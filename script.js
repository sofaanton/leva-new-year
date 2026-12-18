(() => {
  const DURATION = 105;
  const images = [
    { at: 0, src: 'assets/01_home_room.png', title: 'Дома в Сарыколе', label: 'САРЫКОЛЬ · ДОМ', alt: 'Соня и Лёва дома у новогодней ёлки' },
    { at: 15, src: 'assets/02_mc_walk.png', title: 'Мир Minecraft', label: 'ПРАЗДНИЧНЫЙ БЛОЧНЫЙ МИР', alt: 'Соня и Лёва гуляют по снежному миру Minecraft' },
    { at: 24, src: 'assets/03_mc_dragon.png', title: 'Битва с Эндердраконом', label: 'КРАЙ · ФИНАЛЬНАЯ БИТВА', alt: 'Соня и Лёва сражаются с Эндердраконом' },
    { at: 35, src: 'assets/04_gumball_chat.png', title: 'Шутка в Элморе', label: 'ЭЛМОР · НОВОГОДНЯЯ ВЕЧЕРИНКА', alt: 'Друзья смеются на новогодней улице Элмора' },
    { at: 58, src: 'assets/05_search_rob.png', title: 'Поиски пульта', label: 'ЭЛМОР · ПОГОНЯ ЗА РОБОМ', alt: 'Друзья бегут по Элмору в поисках Роба' },
    { at: 67, src: 'assets/06_rob_remote.png', title: 'Тот самый пульт', label: 'ЭЛМОР · ВОЛШЕБНАЯ КНОПКА', alt: 'Роб показывает универсальный пульт возле портала' },
    { at: 78, src: 'assets/07_home_final.png', title: 'Снова дома', label: 'САРЫКОЛЬ · НОВОГОДНЕЕ ЧУДО', alt: 'Лёва дома у ёлки читает сообщение на телефоне' }
  ];
  const chapters = [
    { at: 0, end: 15, title: 'Дома в Сарыколе' },
    { at: 15, end: 35, title: 'Мир Minecraft' },
    { at: 35, end: 58, title: 'Шутка в Элморе' },
    { at: 58, end: 78, title: 'Поиски пульта' },
    { at: 78, end: 105, title: 'Снова дома' }
  ];
  const dialogues = [
    [0, 'ЛЁВА', 'Смотри, я почти достроил!'], [5, 'СОНЯ', 'Ух ты! Получается целый снежный замок!'], [10, 'ЛЁВА', 'Ой… не та клавиша!'], [12.4, 'СОНЯ', 'Лёва, смотри — портал!'],
    [15, 'ЛЁВА', 'Добро пожаловать в мой мир!'], [19, 'СОНЯ', 'Давай заглянем в тот сундук.'], [23, 'ЛЁВА', 'А там… Эндердракон!'], [26, 'СОНЯ', 'Держись, я отвлеку его!'], [30, 'ЛЁВА', 'Алмазный меч — вперёд!'], [33, 'ЛЁВА', 'Победа! Прыгаем в портал!'],
    [35, 'ГАМБОЛ', 'Ого, гости из другого измерения! Как раз к Новому году!'], [40, 'ДАРВИН', 'Хотите крутую зимнюю шутку? Почему снеговик никогда не спорит с Дедом Морозом?'], [45, 'ЛЁВА', 'Почему?'], [47, 'ГАМБОЛ И ДАРВИН', 'Потому что у него от аргументов сразу мозги тают! Ха-ха-ха!'], [53, 'ГАМБОЛ', 'Чтобы вернуться домой, вам нужен пульт Роба! Он вечно где-то прячется в Элморе — погнали искать!'],
    [58, 'СОНЯ', 'Роб опять где-то спрятался? Тогда за ним!'], [62, 'ДАРВИН', 'Вон он! За порталом!'], [67, 'СОНЯ', 'Роб, помоги нам вернуться домой, пожалуйста!'], [71, 'РОБ', 'Хе-хе! Конечно. Универсальный пульт готов!'], [74, 'ЛЁВА', 'Кнопка перемотки — жми!'], [76, 'СОНЯ', 'Держись за руку!'],
    [78, 'ЛЁВА', 'Я дома! Это было невероятно!'], [82, 'СОНЯ · СООБЩЕНИЕ', 'Лёвушка, мы справились! Даже Эндердракон и мир Гамбола нам не помеха ❤️'], [89, 'СОНЯ · СООБЩЕНИЕ', 'Даже когда я уеду в Челябинск, я всегда рядом с тобой, мой самый крутой младший брат!'], [96, 'СОНЯ · СООБЩЕНИЕ', 'Я тебя очень-очень сильно люблю! С Новым годом, чемпион! 🎄✨❤️'], [101, 'ЛЁВА', 'Соня и Лёва — лучшая команда!']
  ];
  const fx = [
    [12, 'portal'], [12.5, 'explosion'], [25, 'portal'], [27, 'sword'], [30, 'sword'], [33.4, 'portal'],
    [47.2, 'laugh'], [48, 'confetti'], [59, 'whoosh'], [67.5, 'remote'], [72, 'remote'], [75, 'portal'], [78, 'portal'], [82, 'ding'], [89, 'ding'], [96, 'ding'], [100, 'chime']
  ];
  const $ = (id) => document.getElementById(id);
  const image = $('sceneImage'), stage = $('stage'), canvas = $('particles'), ctx = canvas.getContext('2d'), songTrack = $('songTrack');
  let time = 0, previousTime = -1, playing = true, soundOn = false, audio = null, lastDialogue = -1, particles = [], lastFrame = 0;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function format(t) { const n = Math.max(0, Math.floor(t)); return `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`; }
  function imageAt(t) { let found = images[0]; for (const item of images) if (item.at <= t) found = item; return found; }
  function chapterAt(t) { return chapters.findIndex(c => t >= c.at && t < c.end); }
  function showDialogue(t) {
    let idx = 0; for (let i = 0; i < dialogues.length; i++) if (dialogues[i][0] <= t) idx = i;
    if (idx === lastDialogue) return; lastDialogue = idx;
    $('speaker').textContent = dialogues[idx][1]; $('subtitleText').textContent = dialogues[idx][2];
    const box = $('subtitle'); box.classList.remove('pop'); void box.offsetWidth; box.classList.add('pop');
  }
  function updateImage(t) {
    const item = imageAt(t);
    if (image.dataset.src !== item.src) {
      image.classList.add('is-changing');
      setTimeout(() => { image.src = item.src; image.alt = item.alt; image.dataset.src = item.src; image.classList.remove('is-changing'); }, 260);
    }
    const idx = chapterAt(t), chapter = chapters[idx];
    $('chapterTitle').textContent = chapter.title;
    $('chapterDrawer').querySelectorAll('button').forEach((button, i) => button.classList.toggle('active', i === idx));
    $('nowTitle').textContent = 'С Новым годом, братишка';
    $('nowSubtitle').textContent = `Песня · сцена ${String(idx + 1).padStart(2, '0')} из 05`;
    $('sceneLabel').textContent = item.label;
    $('chapter-index').textContent = String(idx + 1).padStart(2, '0');
  }
  function update(t) {
    time = Math.max(0, Math.min(DURATION, t));
    const pct = time / DURATION * 100; $('progressFill').style.width = pct + '%'; $('progressKnob').style.left = pct + '%';
    $('progressTrack').setAttribute('aria-valuenow', String(Math.round(time))); $('currentTime').textContent = format(time);
    updateImage(time); showDialogue(time);
    const inChat = time >= 81.5 && time < 101;
    $('phoneOverlay').classList.toggle('visible', inChat);
    $('finalCard').classList.toggle('visible', time >= 100);
    if (time < 81.5) { $('chatBody').innerHTML = '<div class="chat-date">31 декабря · Новый год</div>'; }
    else {
      const msgs = [[82, 'Лёвушка, мы справились! Даже Эндердракон и мир Гамбола нам не помеха ❤️'], [89, 'Даже когда я уеду в Челябинск, я всегда рядом с тобой, мой самый крутой младший брат!'], [96, 'Я тебя очень-очень сильно люблю! С Новым годом, чемпион! 🎄✨❤️']];
      const visible = msgs.filter(m => m[0] <= time);
      const chat = $('chatBody');
      if (chat.dataset.count !== String(visible.length)) {
        chat.dataset.count = String(visible.length); chat.innerHTML = '<div class="chat-date">31 декабря · Новый год</div>';
        visible.forEach(m => { const bubble = document.createElement('div'); bubble.className = 'message-bubble'; bubble.textContent = m[1]; chat.appendChild(bubble); });
      }
    }
    if (soundOn && playing && !songTrack.paused && songTrack.readyState >= 1 && Math.abs(songTrack.currentTime - time) > 1.5) songTrack.currentTime = Math.min(time, Math.max(0, songTrack.duration - .05));
    if (previousTime >= 0 && time >= previousTime) fx.forEach(([at, name]) => { if (at > previousTime && at <= time) { effect(name); if (name === 'portal' || name === 'confetti') burst(name); if (name === 'explosion' || name === 'sword' || name === 'whoosh') shake(); } });
    previousTime = time;
  }
  function togglePlay() {
    playing = !playing; $('playPause').textContent = playing ? 'Ⅱ' : '▶'; $('playPause').setAttribute('aria-label', playing ? 'Пауза' : 'Воспроизвести');
    $('playHint').classList.toggle('visible', !playing); $('equalizer').classList.toggle('playing', playing && soundOn);
    if (playing && time >= DURATION) { time = 0; previousTime = -1; lastDialogue = -1; update(0); }
    if (soundOn) setMusic(playing);
  }
  function seek(t) { previousTime = -1; lastDialogue = -1; update(t); if (soundOn) setMusic(playing); }
  function jumpChapter(direction) { const i = chapterAt(time); const next = Math.max(0, Math.min(chapters.length - 1, i + direction)); seek(chapters[next].at); playing = true; syncPlay(); }
  function syncPlay(){ $('playPause').textContent = playing ? 'Ⅱ' : '▶'; $('playPause').setAttribute('aria-label', playing ? 'Пауза' : 'Воспроизвести'); $('playHint').classList.toggle('visible', !playing); $('equalizer').classList.toggle('playing', playing && soundOn); }

  function ensureAudio() {
    if (!audio) { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false; audio = new AC(); }
    if (audio.state === 'suspended') audio.resume(); return true;
  }
  function tone(freq, duration, type = 'sine', gain = .08, when = 0, endFreq = freq) {
    if (!audio) return; const start = audio.currentTime + when, osc = audio.createOscillator(), vol = audio.createGain();
    osc.type = type; osc.frequency.setValueAtTime(Math.max(30, freq), start); if (endFreq !== freq) osc.frequency.exponentialRampToValueAtTime(Math.max(30, endFreq), start + duration);
    vol.gain.setValueAtTime(.0001, start); vol.gain.exponentialRampToValueAtTime(gain, start + Math.min(.025, duration / 3)); vol.gain.exponentialRampToValueAtTime(.0001, start + duration);
    osc.connect(vol); vol.connect(audio.destination); osc.start(start); osc.stop(start + duration + .02);
  }
  function noise(duration, gain, filterFreq = 1000) {
    if (!audio) return; const length = Math.ceil(audio.sampleRate * duration), buffer = audio.createBuffer(1, length, audio.sampleRate), data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2);
    const src = audio.createBufferSource(), filter = audio.createBiquadFilter(), vol = audio.createGain(); src.buffer = buffer; filter.type = 'lowpass'; filter.frequency.value = filterFreq; vol.gain.value = gain; src.connect(filter); filter.connect(vol); vol.connect(audio.destination); src.start();
  }
  function effect(name) {
    if (!soundOn || !ensureAudio()) return;
    if (name === 'portal') { [523,659,784,1047].forEach((n,i)=>tone(n,.58,'sine',.055,i*.075,n*1.35)); }
    if (name === 'explosion') { noise(.65,.18,480); tone(92,.48,'sine',.22,0,38); }
    if (name === 'sword') { noise(.22,.12,2600); tone(940,.19,'triangle',.07,0,340); }
    if (name === 'laugh') { [0,.18,.38,.58,.76].forEach((d,i)=>tone(i%2?460:620,.17,'triangle',.045,d,i%2?720:510)); }
    if (name === 'remote') { tone(1180,.06,'square',.045); tone(720,.11,'sine',.05,.06); }
    if (name === 'ding') { tone(1046,.42,'sine',.07); tone(1568,.55,'sine',.035,.035); }
    if (name === 'whoosh') { noise(.8,.11,1400); }
    if (name === 'chime') { [659,784,988,1318].forEach((n,i)=>tone(n,.9,'sine',.05,i*.16)); }
  }
  function setMusic(on) {
    if (!on || !soundOn) { songTrack.pause(); return; }
    if (songTrack.readyState >= 1 && Number.isFinite(songTrack.duration)) {
      songTrack.currentTime = Math.min(time, Math.max(0, songTrack.duration - .05));
    } else {
      songTrack.addEventListener('loadedmetadata', () => {
        if (soundOn && playing && Number.isFinite(songTrack.duration)) songTrack.currentTime = Math.min(time, Math.max(0, songTrack.duration - .05));
      }, { once: true });
    }
    songTrack.play().catch(() => { $('nowSubtitle').textContent = 'Проверь подключение к интернету'; });
  }
  function toggleSound() {
    if (!soundOn && !ensureAudio()) return;
    soundOn = !soundOn; $('soundToggle').classList.toggle('muted', !soundOn); $('soundToggle').setAttribute('aria-label', soundOn ? 'Выключить звук' : 'Включить звук');
    $('equalizer').classList.toggle('playing', soundOn && playing); setMusic(soundOn && playing);
  }
  function burst(kind) { const colors = kind === 'portal' ? ['#e3a6ff','#7fe9ff','#ffd67a','#a99aff'] : ['#ffe28a','#fff5da','#d58068','#96c0a7']; for(let i=0;i<(kind==='portal'?65:75);i++){const a=Math.random()*Math.PI*2,s=1+Math.random()*4;particles.push({x:.5,y:.56,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:45+Math.random()*40,size:2+Math.random()*5,color:colors[i%colors.length],shape:kind==='confetti'?'rect':'dot'});} }
  function shake(){ if(reduceMotion)return; stage.classList.remove('shake'); void stage.offsetWidth; stage.classList.add('shake'); setTimeout(()=>stage.classList.remove('shake'),450); }
  function resizeCanvas(){const r=stage.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(r.width*d);canvas.height=Math.round(r.height*d);ctx.setTransform(d,0,0,d,0,0);}
  function particleFrame(now){requestAnimationFrame(particleFrame); if(reduceMotion)return; const dt=Math.min(2,(now-lastFrame)/16.7||1);lastFrame=now;const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
    if(Math.random()<.23&&particles.length<100)particles.push({x:Math.random(),y:-.04,vx:(Math.random()-.5)*.32,vy:.25+Math.random()*.5,life:150+Math.random()*180,size:1+Math.random()*3,color:time>78?'#f5d58d':'#ffffff',shape:'dot',ambient:true});
    ctx.clearRect(0,0,w,h);particles=particles.filter(p=>p.life>0&&p.y<1.1);for(const p of particles){p.x+=p.vx*.001*dt;p.y+=p.vy*.001*dt;p.life-=dt;ctx.globalAlpha=Math.min(1,p.life/(p.ambient?45:20),p.ambient?.6:1);ctx.fillStyle=p.color;if(p.shape==='rect'){ctx.save();ctx.translate(p.x*w,p.y*h);ctx.rotate((p.life%50)*.05);ctx.fillRect(-p.size/2,-p.size/2,p.size,p.size*1.5);ctx.restore();}else{ctx.beginPath();ctx.arc(p.x*w,p.y*h,p.size*(p.ambient?1:.7),0,Math.PI*2);ctx.fill();}}
    ctx.globalAlpha=1;
  }
  function tick(now){if(playing){const elapsed=(now-tick.last)/1000||0;tick.last=now;update(time+elapsed);if(time>=DURATION){playing=false;syncPlay();setMusic(false);}}else tick.last=now;requestAnimationFrame(tick);} tick.last=performance.now();

  $('playPause').addEventListener('click',togglePlay);stage.addEventListener('click',togglePlay);$('soundToggle').addEventListener('click',toggleSound);
  $('prevScene').addEventListener('click',()=>jumpChapter(-1));$('nextScene').addEventListener('click',()=>jumpChapter(1));$('chaptersToggle').addEventListener('click',()=>$('chapterDrawer').classList.toggle('open'));
  $('chapterDrawer').addEventListener('click',e=>{const b=e.target.closest('button[data-time]');if(b){seek(Number(b.dataset.time));playing=true;syncPlay();$('chapterDrawer').classList.remove('open');}});
  $('progressTrack').addEventListener('click',e=>{const r=e.currentTarget.getBoundingClientRect();seek(Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*DURATION);});
  $('progressTrack').addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();seek(time+5)}if(e.key==='ArrowLeft'){e.preventDefault();seek(time-5)}if(e.key==='Home')seek(0);if(e.key==='End')seek(DURATION)});
  $('fullscreen').addEventListener('click',()=>{const el=$('stage');if(!document.fullscreenElement)el.requestFullscreen?.();else document.exitFullscreen?.();});
  document.addEventListener('keydown',e=>{if(e.target.closest('button')||e.target.matches('input'))return;if(e.code==='Space'){e.preventDefault();togglePlay()}if(e.key==='ArrowRight')seek(time+5);if(e.key==='ArrowLeft')seek(time-5)});
  image.dataset.src = images[0].src; resizeCanvas(); addEventListener('resize',resizeCanvas); update(0); $('equalizer').classList.add('playing'); requestAnimationFrame(particleFrame); requestAnimationFrame(tick);
})();
