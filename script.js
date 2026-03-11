// Deezer Trends — client-only implementation using JSONP
(function(){
  const audio = document.getElementById('audio');
  const resultsEl = document.getElementById('results');
  const trendingEl = document.getElementById('trending');
  const form = document.getElementById('searchForm');
  const q = document.getElementById('q');
  const player = document.getElementById('player');
  const pCover = document.getElementById('p-cover');
  const pTitle = document.getElementById('p-title');
  const pArtist = document.getElementById('p-artist');
  const playBtn = document.getElementById('play');
  const prevBtn = document.getElementById('prev');
  const nextBtn = document.getElementById('next');
  const progress = document.getElementById('progress');

  // SVG icons
  const prevSVG = '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11 12L18 18V6L11 12Z" fill="currentColor"/><path d="M6 12L9 18V6L6 12Z" fill="currentColor"/></svg>';
  const playSVG = '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 5v14l11-7L8 5z" fill="currentColor"/></svg>';
  const pauseSVG = '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 5h4v14H6z" fill="currentColor"/><path d="M14 5h4v14h-4z" fill="currentColor"/></svg>';
  const nextSVG = '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13 12L6 6v12l7-6z" fill="currentColor"/><path d="M18 6v12h-2V6h2z" fill="currentColor"/></svg>';

  // initialize icons
  prevBtn.innerHTML = prevSVG;
  playBtn.innerHTML = playSVG;
  nextBtn.innerHTML = nextSVG;

  let queue = [];
  let currentIndex = -1;

  function jsonp(url, cb) {
    const name = 'dzcb_' + Math.random().toString(36).slice(2);
    return new Promise((resolve, reject) => {
      window[name] = function(data){
        resolve(data);
        try { delete window[name]; } catch(e) { window[name] = undefined; }
        script.remove();
      };
      const script = document.createElement('script');
      script.src = url + (url.includes('?') ? '&' : '?') + 'output=jsonp&callback=' + name;
      script.onerror = (e)=>{ reject(e); try{ script.remove(); delete window[name]; }catch{} };
      document.body.appendChild(script);
    });
  }

  function renderTrackCard(track){
    const el = document.createElement('div');
    el.className = 'track-card';
    el.innerHTML = `
      <img src="${track.album.cover_medium}" alt="cover" />
      <div class="track-info">
        <div class="track-title">${escapeHtml(track.title)}</div>
        <div class="track-sub">${escapeHtml(track.artist.name)} • ${escapeHtml(track.album.title)}</div>
      </div>
      <button class="btn-preview">Preview</button>
    `;
    el.querySelector('.btn-preview').addEventListener('click', ()=>enqueueAndPlay(track));
    return el;
  }

  function renderListItem(track){
    const li = document.createElement('li');
    li.className = 'track-row';
    li.innerHTML = `
      <img src="${track.album.cover_small}" alt="cover" />
      <div class="track-meta">
        <div class="track-title">${escapeHtml(track.title)}</div>
        <div class="track-sub">${escapeHtml(track.artist.name)} • ${escapeHtml(track.album.title)}</div>
      </div>
      <div style="margin-left:auto"><button class="btn-preview">Preview</button></div>
    `;
    li.querySelector('.btn-preview').addEventListener('click', ()=>enqueueAndPlay(track));
    return li;
  }

  function escapeHtml(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

  function enqueueAndPlay(track){
    // add to queue and play immediately
    queue = [track];
    currentIndex = 0;
    playCurrent();
  }

  function playCurrent(){
    const t = queue[currentIndex];
    if (!t) return stopPlayer();
    audio.src = t.preview;
    pCover.src = t.album.cover_small;
    pTitle.textContent = t.title;
    pArtist.textContent = t.artist.name;
    player.classList.remove('hidden');
    audio.play().then(()=>{ playBtn.textContent = 'Pause'; }).catch(()=>{});
  }

  function stopPlayer(){ audio.pause(); player.classList.add('hidden'); }

  playBtn.addEventListener('click', ()=>{
    if (audio.paused) audio.play().then(()=>{ playBtn.innerHTML = pauseSVG; playBtn.setAttribute('aria-label','Pause'); }).catch(()=>{});
    else { audio.pause(); playBtn.innerHTML = playSVG; playBtn.setAttribute('aria-label','Play'); }
  });

  prevBtn.addEventListener('click', ()=>{
    if (currentIndex > 0){ currentIndex--; playCurrent(); }
  });
  nextBtn.addEventListener('click', ()=>{
    if (currentIndex < queue.length -1){ currentIndex++; playCurrent(); }
  });

  audio.addEventListener('timeupdate', ()=>{
    if (!audio.duration) return; progress.style.width = ((audio.currentTime / audio.duration) * 100) + '%';
  });
  audio.addEventListener('ended', ()=>{ playBtn.textContent='Play'; });

  // ensure correct icon when playback ends
  audio.addEventListener('ended', ()=>{ playBtn.innerHTML = playSVG; playBtn.setAttribute('aria-label','Play'); });

  async function loadTrending(){
    trendingEl.innerHTML = '';
    try{
      const res = await jsonp('https://api.deezer.com/chart/0/tracks');
      const tracks = res.data || [];
      tracks.slice(0,12).forEach(t=> trendingEl.appendChild(renderTrackCard(t)));
    }catch(e){ console.warn('trending load failed',e); }
  }

  async function doSearch(qs){
    resultsEl.innerHTML = '';
    try{
      const res = await jsonp('https://api.deezer.com/search?q=' + encodeURIComponent(qs));
      const tracks = res.data || [];
      if (!tracks.length) resultsEl.innerHTML = '<li class="track-row">No results</li>';
      tracks.slice(0,20).forEach(t=> resultsEl.appendChild(renderListItem(t)));
    }catch(e){ console.warn('search failed',e); }
  }

  form.addEventListener('submit', (ev)=>{ ev.preventDefault(); const v = q.value.trim(); if (v) doSearch(v); });

  // init
  loadTrending();
  // expose for debugging
  window.deezerMini = { loadTrending, doSearch };
})();
