(() => {
  'use strict';
  const config = window.CREATOR_CONFIG;
  const modal = document.getElementById('modal');
  const content = document.getElementById('modal-content');
  let lastFocus;
  const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const safeURL = value => { try { const url = new URL(value); return url.protocol === 'https:' ? url.href : ''; } catch { return ''; } };
  const heading = (eyebrow, title) => `<span class="modal-eyebrow">${eyebrow}</span><h2 id="modal-title">${title}</h2>`;
  function show(html) {
    if (!modal.open) lastFocus = document.activeElement;
    content.innerHTML = html;
    if (!modal.open) modal.showModal();
    document.body.classList.add('modal-open');
    modal.scrollTop = 0;
  }
  function close() { modal.close(); }
  modal.addEventListener('close', () => { document.body.classList.remove('modal-open'); lastFocus?.focus(); });
  document.querySelector('.modal-close').addEventListener('click', close);
  modal.addEventListener('click', event => { if (event.target === modal) { const rect = modal.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) close(); } });
  const socialNames = { youtube:'YouTube', instagram:'Instagram', kick:'Kick', twitch:'Twitch' };
  function social(platform) {
    const url = safeURL(config[platform]);
    if (url) { window.open(url, '_blank', 'noopener,noreferrer'); return; }
    show(heading('A NEW CHAPTER', `${socialNames[platform]} is on the way.`) + `<p>The official Abhiyukth Vlogs ${socialNames[platform]} link will be added here soon. In the meantime, take a look around the stories and creative space.</p><a class="button button-green" href="#stories" data-close>Explore the stories</a>`);
  }
  function socialRows() {
    return ['youtube','instagram','kick','twitch'].filter(platform => config[platform]).map(platform => `<button data-social="${platform}">${socialNames[platform]} <span>Visit channel</span></button>`).join('') + (config.otherLinks || []).filter(link => safeURL(link.url)).map(link => `<a href="${escapeHTML(safeURL(link.url))}" target="_blank" rel="noopener noreferrer">${escapeHTML(link.label)}<span>Visit</span></a>`).join('');
  }
  const pages = [
    {title:'My little universe', text:'YouTube, Instagram, socials and all my links', target:'#links'},
    {title:'Stories & the creative lab', text:'Vlogs, travel, camera, setup and behind the scenes', target:'#stories'},
    {title:'Press play', text:'Music, playlists and a starter mix', target:'#music'},
    {title:'After hours', text:'Games, Detroit, God of War and GTA', target:'#games'},
    {title:'The Q&A', text:'About Abhiyukth, videos and collaborations', target:'#faq'},
    {title:'Let’s connect', text:'Contact, say hello and work together', target:'#connect'}
  ];
  function renderSearch(query = '') {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const matches = pages.filter(page => terms.every(term => `${page.title} ${page.text}`.toLowerCase().includes(term)));
    document.getElementById('search-results').innerHTML = matches.length ? matches.map(page => `<a class="search-result" href="${page.target}" data-close>${page.title}<small>${page.text}</small></a>`).join('') : '<p>No matches yet. Try “music”, “stories”, “games” or “contact”.</p>';
  }
  const dialogs = {
    about() { show(heading('A LITTLE INTRODUCTION', 'Hey, I’m Abhiyukth.') + '<p>Welcome to Abhiyukth Vlogs — a space for everyday moments, new places, and the stories in between.</p><p>A camera, a little curiosity, and something worth remembering. That’s the spirit of this little corner of the internet.</p><div class="dialog-links">' + socialRows() + '</div>'); },
    tree() { show(heading('ONE PLACE. ALL THE LINKS.', 'The Abhiyukth tree.') + '<p>Find the channel and every other corner of my world.</p><div class="dialog-links">' + socialRows() + '<a href="#stories" data-close>Stories & creative space <span>Explore</span></a><a href="#music" data-close>The music shelf <span>Listen</span></a></div><button class="button" id="copy-site">Copy this website link</button>'); },
    contact() {
      const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.email) ? config.email : '';
      show(heading('LET’S MAKE SOMETHING REAL', 'It starts with hello.') + `<p>${email ? 'Have an idea, a collaboration, or just something to say? Get in touch.' : 'Choose a social channel below to connect with Abhiyukth Vlogs.'}</p><div class="dialog-links">${email ? `<a href="mailto:${escapeHTML(encodeURIComponent(email))}">${escapeHTML(email)}<span>Email me</span></a>` : ''}${socialRows()}</div>`);
    },
    search() { show(heading('FIND YOUR WAY', 'What’s on your mind?') + '<form action="https://www.google.com/search" method="get" target="_blank" rel="noopener noreferrer"><label for="site-search">Find something here, or search the web</label><input id="site-search" name="q" class="search-input" type="search" placeholder="Try stories, music, games…" autocomplete="off" required><button class="button" type="submit">Search on Google</button></form><div id="search-results" class="search-results" aria-live="polite"></div>'); renderSearch(); document.getElementById('site-search').focus(); document.getElementById('site-search').addEventListener('input', event => renderSearch(event.target.value)); },
    kit() { show(heading('THE CREATOR KIT', 'Abhiyukth Vlogs.') + '<p>A quick introduction to the name behind the stories. Live public count estimates are shown in the Community section.</p><div class="kit-grid"><div><span>CREATOR</span>Abhiyukth</div><div><span>BRAND</span>Abhiyukth Vlogs</div><div><span>CONTENT</span>Vlogs, gaming & travel</div><div><span>CHANNEL METRICS</span>Live estimates above</div></div><button class="button button-green" id="download-kit">Download creator introduction</button><button class="button" data-modal="contact">Let’s connect</button>'); }
  };
  const stories = [
    {image:'mountains.jpg',title:'A little further. A little freer.',category:'OUT & ABOUT',text:'A space for new places, open roads, and the moments that make a trip worth remembering.'},
    {image:'camera.jpg',title:'Where the story starts.',category:'BEHIND THE LENS',text:'A look at the creative side: ideas, filming days, editing sessions, and everything that happens before the upload.'},
    {image:'setup.jpg',title:'Just one more game.',category:'OFF DUTY',text:'The corner for gaming, a future setup tour, and a little downtime between stories.'},
    {image:'road.jpg',title:'Good things take a detour.',category:'THE NEXT CHAPTER',text:'A place to share the next adventure, celebrate a milestone, or tell a story that deserves its own little space.'}
  ];
  function showStory(index) { const story=stories[index]; if (!story) return; show(`<img class="dialog-image" src="assets/${story.image}" alt="${story.title}">` + heading(story.category, story.title) + `<p>${story.text}</p><p><strong>Preview story</strong> — this space is ready for Abhiyukth’s own photos, videos, and story.</p><button class="button button-green" data-social="youtube"><svg><use href="#i-youtube"/></svg>YouTube channel</button>`); }
  let toastTimer;
  function toast(message) { const element=document.getElementById('toast'); element.textContent=message; element.classList.add('visible'); clearTimeout(toastTimer); toastTimer=setTimeout(() => element.classList.remove('visible'),3000); }
  async function copySite() { const url=document.querySelector('link[rel="canonical"]').href; try { await navigator.clipboard.writeText(url); toast('Website link copied'); const button=document.getElementById('copy-site'); if(button) button.textContent='Website link copied'; } catch { show(heading('SHARE THE STORIES','Copy this link.') + `<p>Select and copy the website address below.</p><input class="search-input" value="${escapeHTML(url)}" readonly aria-label="Website URL">`); content.querySelector('input').select(); } }
  function downloadKit() { const text = `ABHIYUKTH VLOGS\nCreator introduction\n\nCreator: Abhiyukth\nBrand: Abhiyukth Vlogs\nContent: Vlogs, gaming and travel\nYouTube: ${safeURL(config.youtube)||'Coming soon'}\nInstagram: ${safeURL(config.instagram)||'Coming soon'}\nKick: ${safeURL(config.kick)||'Coming soon'}\nTwitch: ${safeURL(config.twitch)||'Coming soon'}\nContact: ${config.email||'Coming soon'}\nWebsite: ${document.querySelector('link[rel="canonical"]').href}\n\nPublic channel count estimates are displayed on the website and may be cached.\n`; const url=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'})); const link=document.createElement('a'); link.href=url; link.download='Abhiyukth-Vlogs-Creator-Introduction.txt'; document.body.append(link); link.click(); link.remove(); setTimeout(()=>URL.revokeObjectURL(url),1000); }
  document.addEventListener('click', event => {
    const target=event.target.closest('[data-modal], [data-social], [data-story], [data-close], #copy-site, #download-kit');
    if (!target) return;
    if (target.dataset.modal) dialogs[target.dataset.modal]?.();
    else if (target.dataset.social) social(target.dataset.social);
    else if (target.dataset.story !== undefined) showStory(Number(target.dataset.story));
    else if (target.hasAttribute('data-close')) close();
    else if (target.id==='copy-site') copySite();
    else if (target.id==='download-kit') downloadKit();
  });
  const countAPI = 'https://api.nextcounts.com/api';
  const countFormat = new Intl.NumberFormat('en-IN');
  const countNodes = {
    youtube: { value: document.getElementById('youtube-count'), status: document.getElementById('youtube-status'), path: '/youtube/channel/%40abhiyukthvlogs', label: 'YouTube subscribers' },
    instagram: { value: document.getElementById('instagram-count'), status: document.getElementById('instagram-status'), path: '/instagram/user/_abhiyukth_vlogs/realtime', label: 'Instagram followers' }
  };
  let lastCountsUpdate = 0;
  async function refreshCount(platform) {
    const view = countNodes[platform];
    view.status.textContent = 'Refreshing…';
    try {
      const response = await fetch(countAPI + view.path, { headers: { Accept: 'application/json' }, cache: 'no-store', signal: AbortSignal.timeout(10000) });
      if (!response.ok) throw new Error('Count service unavailable');
      const result = await response.json();
      const data = result?.data;
      const count = platform === 'youtube' ? (data?.subscribersCount ?? data?.currentCount) : data?.currentCount;
      if (result?.success === false || !Number.isFinite(Number(count)) || Number(count) < 0) throw new Error('Count unavailable');
      view.value.textContent = countFormat.format(Number(count));
      view.status.textContent = 'Public estimate';
      return true;
    } catch {
      view.value.textContent = 'Unavailable';
      view.status.textContent = 'Try again later';
      return false;
    }
  }
  async function refreshKick() {
    const count = document.getElementById('kick-count');
    const status = document.getElementById('kick-status');
    const label = document.getElementById('kick-label');
    if (!count || !status || !label) return false;
    status.textContent = 'Refreshing…';
    try {
      const response = await fetch('/api/kick', {headers:{Accept:'application/json'}, signal:AbortSignal.timeout(12000)});
      const data = await response.json();
      if (!response.ok || data.ok !== true || typeof data.isLive !== 'boolean') throw new Error('Unavailable');
      if (data.isLive && (!Number.isSafeInteger(data.viewers) || data.viewers < 0)) throw new Error('Unavailable');
      count.textContent = data.isLive ? countFormat.format(data.viewers) : 'Offline';
      label.textContent = data.isLive ? 'live viewers' : 'stream offline';
      status.textContent = data.isLive ? '● Live now' : '● Not streaming';
      return true;
    } catch {
      count.textContent = 'Unavailable';
      label.textContent = 'live status';
      status.textContent = 'Try again later';
      return false;
    }
  }
  async function refreshCounts() {
    const refreshButton = document.getElementById('refresh-counts');
    if (refreshButton?.disabled) return;
    lastCountsUpdate = Date.now();
    if (refreshButton) { refreshButton.disabled = true; refreshButton.setAttribute('aria-busy', 'true'); }
    const [youtube, instagram, kick] = await Promise.all([refreshCount('youtube'), refreshCount('instagram'), refreshKick()]);
    const stamp = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' }).format(new Date());
    document.getElementById('counts-updated').textContent = (youtube || instagram || kick ? 'Last checked: ' : 'Could not retrieve counts · Last checked: ') + stamp + ' IST';
    lastCountsUpdate = Date.now();
    if (refreshButton) { refreshButton.disabled = false; refreshButton.removeAttribute('aria-busy'); }
  }
  document.getElementById('refresh-counts')?.addEventListener('click', refreshCounts);
  refreshCounts();
  setInterval(() => { if (!document.hidden && !document.getElementById('refresh-counts')?.disabled) refreshKick(); }, 60000);
  setInterval(() => { if (!document.hidden && Date.now() - lastCountsUpdate >= 300000) refreshCounts(); }, 30000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - lastCountsUpdate >= 300000) refreshCounts(); });
  const toggle=document.querySelector('.mobile-toggle');
  const nav=document.getElementById('mobile-nav');
  const setMenu = open => { nav.hidden=!open; toggle.setAttribute('aria-expanded',String(open)); toggle.setAttribute('aria-label',open?'Close menu':'Open menu'); toggle.querySelector('use').setAttribute('href',open?'#i-close':'#i-menu'); };
  toggle.addEventListener('click',()=>setMenu(nav.hidden));
  nav.addEventListener('click',event=>{if(event.target.closest('a,button'))setMenu(false);});
  document.addEventListener('keydown',event=>{if(event.key==='Escape')setMenu(false);});
  matchMedia('(min-width:851px)').addEventListener('change',event=>{if(event.matches)setMenu(false);});
  const time=document.getElementById('local-time');
  function updateClock(){time.textContent='INDIA / '+new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit',hour12:true}).format(new Date()).toUpperCase()+' IST';}
  updateClock();setInterval(updateClock,30000);document.getElementById('year').textContent=new Date().getFullYear();
})();
