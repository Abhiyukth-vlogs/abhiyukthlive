let tokenCache;
let statusCache;
let pendingStatus;

async function accessToken() {
  if (tokenCache && Date.now() < tokenCache.expires) return tokenCache.value;
  const id = process.env.KICK_CLIENT_ID || process.env.Kick_Id;
  const secret = process.env.KICK_CLIENT_SECRET;
  if (!id || !secret) throw new Error('not_configured');
  const response = await fetch('https://id.kick.com/oauth/token', {
    method: 'POST',
    headers: {'Content-Type':'application/x-www-form-urlencoded', Accept:'application/json'},
    body: new URLSearchParams({grant_type:'client_credentials', client_id:id, client_secret:secret}),
    signal: AbortSignal.timeout(5000)
  });
  if (!response.ok) throw new Error('token_unavailable');
  const result = await response.json();
  if (typeof result.access_token !== 'string' || !result.access_token) throw new Error('token_unavailable');
  const ttl = Number(result.expires_in);
  tokenCache = {value:result.access_token, expires:Date.now() + Math.max(0,(Number.isFinite(ttl)?ttl:60)-30)*1000};
  return tokenCache.value;
}

async function readStatus() {
  if (statusCache && Date.now() < statusCache.expires) return statusCache.value;
  if (pendingStatus) return pendingStatus;
  pendingStatus = (async () => {
    let response = await fetch('https://api.kick.com/public/v1/channels?slug=abhiyukthvlogs', {
      headers: {Authorization:'Bearer '+await accessToken(), Accept:'application/json'},
      signal: AbortSignal.timeout(5000)
    });
    if (response.status === 401) {
      tokenCache = undefined;
      response = await fetch('https://api.kick.com/public/v1/channels?slug=abhiyukthvlogs', {
        headers: {Authorization:'Bearer '+await accessToken(), Accept:'application/json'},
        signal: AbortSignal.timeout(5000)
      });
    }
    if (!response.ok) throw new Error('channel_unavailable');
    const data = await response.json();
    const channel = Array.isArray(data.data) ? data.data.find(c=>c.slug?.toLowerCase()==='abhiyukthvlogs') : null;
    const stream = channel?.stream;
    if (!stream || typeof stream.is_live !== 'boolean') throw new Error('channel_unavailable');
    if (stream.is_live && (!Number.isSafeInteger(stream.viewer_count) || stream.viewer_count < 0)) throw new Error('channel_unavailable');
    const value = {ok:true,isLive:stream.is_live,viewers:stream.is_live?stream.viewer_count:null,checkedAt:new Date().toISOString()};
    statusCache = {value,expires:Date.now()+30000};
    return value;
  })();
  try { return await pendingStatus; } finally { pendingStatus = undefined; }
}

module.exports = async function handler(req,res) {
  if (req.method !== 'GET') {res.setHeader('Allow','GET');return res.status(405).json({ok:false});}
  try {
    const data = await readStatus();
    res.setHeader('Cache-Control','public, s-maxage=30, stale-while-revalidate=30');
    return res.status(200).json(data);
  } catch(err) {
    res.setHeader('Cache-Control','no-store');
    return res.status(503).json({ok:false,status:err.message==='not_configured'?'not_configured':'unavailable'});
  }
};
