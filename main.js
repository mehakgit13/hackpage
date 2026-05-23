/* ============================================================
   HACKPAGE — main.js
   Cursor · Particles · Countdown · Timeline · FAQ · Reveal
   ============================================================ */

/* ── Custom Cursor ── */
const cursor         = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');
let mx = 0, my = 0, fx = 0, fy = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';
});
(function animateFol() {
  fx += (mx - fx) * 0.1;
  fy += (my - fy) * 0.1;
  cursorFollower.style.left = fx + 'px';
  cursorFollower.style.top  = fy + 'px';
  requestAnimationFrame(animateFol);
})();

/* ── Navbar scroll ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

/* ── Hamburger ── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

/* ── Hero particles (canvas-free, DOM-based) ── */
const particlesEl = document.getElementById('particles');
const PARTICLE_COUNT = 60;
for (let i = 0; i < PARTICLE_COUNT; i++) {
  const p = document.createElement('div');
  const size = Math.random() * 3 + 1;
  p.style.cssText = `
    position:absolute;
    width:${size}px; height:${size}px;
    border-radius:50%;
    background:rgba(${Math.random() > .5 ? '167,139,250' : '124,58,237'},.${Math.floor(Math.random()*5)+3});
    left:${Math.random()*100}%;
    top:${Math.random()*100}%;
    animation: particleFloat ${4 + Math.random()*8}s ease-in-out ${Math.random()*6}s infinite alternate;
  `;
  particlesEl.appendChild(p);
}
const particleStyle = document.createElement('style');
particleStyle.textContent = `
  @keyframes particleFloat {
    from { transform: translate(0,0) scale(1); opacity:.4; }
    to   { transform: translate(${(Math.random()-.5)*60}px,${-40-Math.random()*60}px) scale(1.5); opacity:.9; }
  }
`;
document.head.appendChild(particleStyle);

/* ── Astro stars ── */
const astroStars = document.getElementById('astroStars');
if (astroStars) {
  for (let i = 0; i < 30; i++) {
    const s = document.createElement('div');
    const sz = Math.random() * 2 + 1;
    s.style.cssText = `
      position:absolute;
      width:${sz}px; height:${sz}px;
      border-radius:50%;
      background:rgba(255,255,255,.${Math.floor(Math.random()*6)+2});
      left:${Math.random()*100}%;
      top:${Math.random()*100}%;
      animation: starTwinkle ${2+Math.random()*4}s ease-in-out ${Math.random()*3}s infinite alternate;
    `;
    astroStars.appendChild(s);
  }
  const starsStyle = document.createElement('style');
  starsStyle.textContent = `@keyframes starTwinkle { from{opacity:.2;transform:scale(.8)} to{opacity:1;transform:scale(1.4)} }`;
  document.head.appendChild(starsStyle);
}

/* ── Scroll reveal ── */
const revealEls = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); revealObs.unobserve(e.target); }
  });
}, { threshold: .15 });
revealEls.forEach(el => revealObs.observe(el));

/* ── Countdown ── */
const deadline = new Date('2025-07-04T23:59:59');
function updateCountdown() {
  const diff = deadline - Date.now();
  if (diff <= 0) { document.getElementById('countdown').innerHTML = '<span style="color:var(--accent)">Registration Closed</span>'; return; }
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  document.getElementById('cd-days').textContent  = String(d).padStart(2,'0');
  document.getElementById('cd-hours').textContent = String(h).padStart(2,'0');
  document.getElementById('cd-mins').textContent  = String(m).padStart(2,'0');
  document.getElementById('cd-secs').textContent  = String(s).padStart(2,'0');
}
setInterval(updateCountdown, 1000);
updateCountdown();

/* ── Challenges ── */
const CHALLENGES = [
  { text: "Develop an AI-driven solution to dynamically control traffic signals based on live camera feeds and vehicle density.", img: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=200&q=70" },
  { text: "Create a web or mobile application that integrates wearable data to provide health insights and medication reminders.", img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=200&q=70" },
  { text: "Build an NLP-based tool to scan long legal contracts and output simplified summaries with key clauses and deadlines.", img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=200&q=70" },
  { text: "Design a predictive model using remote sensing data and live hydrology feeds to forecast and alert flood risks in urban zones.", img: "https://images.unsplash.com/photo-1547683905-f686c993aae5?w=200&q=70" },
  { text: "Create a decentralized platform that allows institutions to issue and verify digital certificates securely.", img: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=200&q=70" },
  { text: "Design a prototype that enables prospective students to explore university campuses remotely with immersive visuals.", img: "https://images.unsplash.com/photo-1562774053-701939374585?w=200&q=70" },
  { text: "Build a machine-learning system that classifies waste into biodegradable, recyclable, and hazardous categories using a live camera feed.", img: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=200&q=70" },
  { text: "Develop a communication app that uses peer-to-peer protocols or SMS fallback to function in areas with limited internet.", img: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=200&q=70" },
  { text: "Build an AI-driven app that uses computer vision to translate ISL gestures into text and speech in multiple Indian languages.", img: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=200&q=70" },
  { text: "Design a conversational assistant trained to provide mental health first aid and connect users to professionals during crises.", img: "https://images.unsplash.com/photo-1573497491765-dccce02b29df?w=200&q=70" },
  { text: "Build a pipeline that processes aerial imagery to detect crop diseases and recommend corrective actions.", img: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=200&q=70" },
  { text: "Create a mobile assistant that helps visually impaired users navigate unfamiliar environments using spatial audio cues.", img: "https://images.unsplash.com/photo-1488229297570-58520851e868?w=200&q=70" },
];

const challengesList = document.getElementById('challengesList');
CHALLENGES.forEach((c, i) => {
  const el = document.createElement('div');
  el.className = 'challenge-item reveal';
  el.innerHTML = `
    <span class="ch-num">0${i+1 < 10 ? i+1 : i+1}</span>
    <img src="${c.img}" alt="challenge ${i+1}" loading="lazy" />
    <p class="ch-text">${c.text}</p>
    <span class="ch-arrow">↗</span>
  `;
  challengesList.appendChild(el);
  revealObs.observe(el);
});

/* ── Timeline Interactive Slider ── */
const TIMELINE = [
  {
    label: "Registrations and Idea\nSubmission Open",
    date: "Thu, Jul 04, 2025",
    detail: "The registration portal goes live! Teams can sign up and begin submitting their initial ideas. Don't miss this window — all ideas must be submitted before the session closes.",
    pct: 0,
  },
  {
    label: "Introductory and Problem\nStatement Explainer Session",
    date: "Thu, Jul 08, 2025",
    detail: "Join our live explainer session where the organizing committee walks through each challenge statement in depth. Mentors will be available for a Q&A session post-briefing.",
    pct: 33,
  },
  {
    label: "Mentor-Mentee\nConnects – Begins",
    date: "Thu, Jul 08, 2025",
    detail: "One-on-one and group mentor sessions begin. Each team will be assigned a dedicated mentor to guide them through ideation, architecture, and development.",
    pct: 66,
  },
  {
    label: "Mentor-Mentee\nConnects – Ends",
    date: "Tue, Jul 16, 2025",
    detail: "The mentoring phase concludes. Teams should have a working prototype or detailed solution blueprint ready for final submission and evaluation.",
    pct: 100,
  },
];

let currentTL = 0;
const track   = document.getElementById('timelineTrack');
const progress= document.getElementById('timelineProgress');
const eventsEl= document.getElementById('timelineEvents');
const detail  = document.getElementById('timelineDetail');
const tlPrev  = document.getElementById('tlPrev');
const tlNext  = document.getElementById('tlNext');
const tlCounter=document.getElementById('tlCounter');

function buildTimeline() {
  eventsEl.innerHTML = '';
  TIMELINE.forEach((ev, i) => {
    const dot = document.createElement('div');
    dot.className = 'tl-event';
    dot.style.left = ev.pct + '%';
    dot.innerHTML = `
      <div class="tl-label-top">${ev.label.replace('\n','<br>')}</div>
      <div class="tl-dot"></div>
      <div class="tl-label-bot">${ev.date}</div>
    `;
    dot.setAttribute('tabindex','0');
    dot.setAttribute('aria-label', ev.label.replace('\n',' '));
    dot.addEventListener('click', () => goToTL(i));
    dot.addEventListener('keydown', e => { if (e.key==='Enter'||e.key===' ') goToTL(i); });
    eventsEl.appendChild(dot);
  });
  updateTL();
}

function goToTL(idx) {
  currentTL = idx;
  updateTL();
}

function updateTL() {
  const ev = TIMELINE[currentTL];
  progress.style.width = ev.pct + '%';
  eventsEl.querySelectorAll('.tl-event').forEach((el, i) => {
    el.classList.toggle('active', i === currentTL);
    el.classList.toggle('past',   i < currentTL);
  });
  detail.style.opacity = '0';
  setTimeout(() => {
    detail.innerHTML = `
      <h4>${TIMELINE[currentTL].label.replace('\n',' ')}</h4>
      <div class="tl-date">${TIMELINE[currentTL].date}</div>
      <p>${TIMELINE[currentTL].detail}</p>
    `;
    detail.style.opacity = '1';
  }, 150);
  tlCounter.textContent = `${currentTL+1} / ${TIMELINE.length}`;
  tlPrev.disabled = currentTL === 0;
  tlNext.disabled = currentTL === TIMELINE.length - 1;
}

tlPrev.addEventListener('click', () => { if (currentTL > 0) goToTL(currentTL - 1); });
tlNext.addEventListener('click', () => { if (currentTL < TIMELINE.length-1) goToTL(currentTL + 1); });

// Keyboard arrow keys for timeline
document.addEventListener('keydown', e => {
  if (document.activeElement.closest('.timeline-slider-wrap')) {
    if (e.key === 'ArrowRight' && currentTL < TIMELINE.length-1) { e.preventDefault(); goToTL(currentTL+1); }
    if (e.key === 'ArrowLeft'  && currentTL > 0)                 { e.preventDefault(); goToTL(currentTL-1); }
  }
});

buildTimeline();

// Auto-advance timeline on first view
let tlAutoStarted = false;
const tlObs = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting && !tlAutoStarted) {
    tlAutoStarted = true;
    let step = 0;
    const autoInterval = setInterval(() => {
      step++;
      if (step >= TIMELINE.length) { clearInterval(autoInterval); return; }
      goToTL(step);
    }, 900);
  }
}, { threshold: .4 });
tlObs.observe(document.getElementById('schedule'));

/* ── FAQ ── */
const FAQS = [
  { q: "Who can participate in the hackathon?", a: "Undergraduate, Graduate/Postgraduate, and PhD students currently enrolled in an Indian institution.", accent: true },
  { q: "What should be the ideal team size?", a: "Each team must consist of 3 to 4 members, possibly from different colleges/universities." },
  { q: "What is the cost of participating?", a: "Participation is entirely free. No registration or submission fee is required." },
  { q: "Can a recent graduate participate?", a: "Only current students from the 2024–25 academic year are eligible.", accent: true },
];

const faqList = document.getElementById('faqList');
FAQS.forEach((f, i) => {
  const item = document.createElement('div');
  item.className = 'faq-item';
  item.innerHTML = `
    <div class="faq-q" tabindex="0" aria-expanded="false">
      <span class="faq-num">0${i+1}</span>
      <span class="faq-q-text ${f.accent ? 'faq-q-color' : ''}">${f.q}</span>
      <span class="faq-chevron">▼</span>
    </div>
    <div class="faq-a" role="region" aria-hidden="true">
      <p>${f.a}</p>
    </div>
  `;
  const qEl = item.querySelector('.faq-q');
  const aEl = item.querySelector('.faq-a');
  const toggle = () => {
    const open = item.classList.toggle('open');
    qEl.setAttribute('aria-expanded', open);
    aEl.setAttribute('aria-hidden', !open);
  };
  qEl.addEventListener('click', toggle);
  qEl.addEventListener('keydown', e => { if (e.key==='Enter'||e.key===' ') { e.preventDefault(); toggle(); } });
  faqList.appendChild(item);
});

/* ── Touch swipe for timeline ── */
let touchStartX = 0;
const tlWrap = document.querySelector('.timeline-slider-wrap');
tlWrap.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
tlWrap.addEventListener('touchend', e => {
  const diff = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(diff) > 40) {
    if (diff < 0 && currentTL < TIMELINE.length-1) goToTL(currentTL+1);
    if (diff > 0 && currentTL > 0)                 goToTL(currentTL-1);
  }
});

/* ── Hover tilt on astro img ── */
const astroImg = document.getElementById('astroImg');
if (astroImg) {
  astroImg.addEventListener('mousemove', e => {
    const r = astroImg.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    astroImg.style.transform = `translate(-50%, -50%) rotateY(${x*20}deg) rotateX(${-y*15}deg) scale(1.06)`;
  });
  astroImg.addEventListener('mouseleave', () => {
    astroImg.style.transform = 'translate(-50%, -50%)';
  });
}
