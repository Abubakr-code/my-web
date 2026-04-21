(function(){
'use strict';
/* ─── AUDIO: Cherry MX Blue style ─── */
const IS_MOBILE=('ontouchstart' in window)||window.innerWidth<768;
let AC=null,SND=false;
function gc(){if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();return AC;}

function playKey(){
  if(!SND||IS_MOBILE)return;
  try{
    const c=gc(),t=c.currentTime;
    const len=Math.floor(c.sampleRate*0.01);
    const b=c.createBuffer(1,len,c.sampleRate);
    const d=b.getChannelData(0);
    for(let i=0;i<len;i++) d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3);
    const s=c.createBufferSource(); s.buffer=b;
    const f=c.createBiquadFilter(); f.type='highpass'; f.frequency.value=3200; f.Q.value=0.4;
    const g=c.createGain(); g.gain.setValueAtTime(0.18,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.01);
    s.connect(f); f.connect(g); g.connect(c.destination); s.start(t);
    const o=c.createOscillator(); const g2=c.createGain();
    o.type='sine'; o.frequency.setValueAtTime(140,t); o.frequency.exponentialRampToValueAtTime(52,t+0.016);
    g2.gain.setValueAtTime(0.07,t); g2.gain.exponentialRampToValueAtTime(0.001,t+0.02);
    o.connect(g2); g2.connect(c.destination); o.start(t); o.stop(t+0.022);
  }catch(e){}
}

function playClick(){
  if(!SND||IS_MOBILE)return;
  try{
    const c=gc(),t=c.currentTime;
    const o=c.createOscillator(); const g=c.createGain();
    o.type='sine'; o.frequency.setValueAtTime(820,t); o.frequency.exponentialRampToValueAtTime(260,t+0.055);
    g.gain.setValueAtTime(0.055,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.06);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t+0.065);
  }catch(e){}
}

function playHover(){
  if(!SND||IS_MOBILE)return;
  try{
    const c=gc(),t=c.currentTime;
    const o=c.createOscillator(); const g=c.createGain();
    o.type='sine'; o.frequency.value=1600;
    g.gain.setValueAtTime(0.018,t); g.gain.exponentialRampToValueAtTime(0.001,t+0.07);
    o.connect(g); g.connect(c.destination); o.start(t); o.stop(t+0.08);
  }catch(e){}
}

const sb=document.getElementById('sb');
sb.addEventListener('click',()=>{
  if(IS_MOBILE){SND=false;sb.textContent='🔇';sb.classList.remove('on');return;}
  SND=!SND; sb.textContent=SND?'🔊':'🔇'; sb.classList.toggle('on',SND);
  if(SND){try{gc().resume();}catch(e){} playClick();}
});

window.addEventListener('scroll',()=>{
  document.getElementById('prg').style.width=Math.min(window.scrollY/(document.body.scrollHeight-window.innerHeight)*100,100)+'%';
},{passive:true});

const btt=document.getElementById('btt');
window.addEventListener('scroll',()=>btt.classList.toggle('vs',window.scrollY>500),{passive:true});
btt.addEventListener('click',()=>{window.scrollTo({top:0,behavior:'smooth'});playClick();});

const cur=document.getElementById('cur');
if(IS_MOBILE){document.body.classList.add('mc');}
else{
  let cx=0,cy=0;
  document.addEventListener('mousemove',e=>{cx=e.clientX;cy=e.clientY;cur.style.left=cx+'px';cur.style.top=cy+'px';},{passive:true});
  document.addEventListener('mousedown',()=>cur.classList.add('ck'));
  document.addEventListener('mouseup',()=>cur.classList.remove('ck'));
  const hs='a,button,.sc,.pj,.bc,.tg,.cl2,.nb,.bsb,.bg,.bo';
  document.querySelectorAll(hs).forEach(el=>{
    el.addEventListener('mouseenter',()=>{cur.classList.add('hv');playHover();});
    el.addEventListener('mouseleave',()=>cur.classList.remove('hv'));
  });
}

const hm=document.getElementById('hm'),mm=document.getElementById('mm');
hm.addEventListener('click',()=>{hm.classList.toggle('op');mm.classList.toggle('op');playClick();});
mm.querySelectorAll('.nl').forEach(l=>l.addEventListener('click',()=>{hm.classList.remove('op');mm.classList.remove('op');}));

const translations={
  uz:{
    navAbout:'Men haqimda', navSkills:'Ko`nikmalar', navProjects:'Loyihalar', navBlog:'Blog', navContact:'Aloqa',
    resume:'Rezyume', mobileResume:'⬇ Rezyumeni yuklash',
    heroCurrent:'Hozirda: eJPT Sertifikatsiya', heroAvailable:'Hamkorlik uchun ochiq',
    heroSubtitle:'Full-Stack Muhandis & <span style="color:var(--gr)">Kiberxavfsizlik</span> Mutaxassisi',
    heroStack:'MERN Stack &bull; <span class="ra">CTF o`yinchisi</span> &bull; OSINT &bull; <span class="ra">Penetratsion test</span>',
    heroViewProjects:'Loyihalarni ko`rish', heroDownloadCv:'CV yuklash', heroContact:'Aloqa',
    skillsTag:'02 / Ekspertiza', skillsTitle:'Texnik arsenal', skillsSubtitle:'Zamonaviy tizimlarni qurish va himoyalashda ishlatadigan texnologiyalarim.',
    projectsTag:'03 / Ishlarim', projectsTitle:'Tanlangan loyihalar', projectsSubtitle:'Full-stack development va security research yo`nalishidagi production darajadagi tizimlar.',
    blogTag:'04 / Bilimlar', blogTitle:'Blog va CTF yechimlari', blogSubtitle:'Security research, CTF va full-stack muhandislik bo`yicha chuqur maqolalar.',
    p1Badge:'Full-Stack', p1Title:'MercuryShop — Full-Stack Commerce', p1Desc:'Mening original full-stack konseptim: MERN asosida e-commerce platforma, admin panel, checkout va analitika bilan.',
    p2Badge:'OSINT', p2Title:'OSINT Atlas — Recon Suite', p2Desc:'Mening original OSINT konseptim: footprint yig`ish, entity bog`lash va tekshiruv timeline hisobotlari.',
    p3Badge:'Security', p3Title:'SentinelX — Security Monitoring', p3Desc:'Mening security yo`nalishidagi konseptim: avtomatik scan pipeline, alert prioritetlash va incident dashboard.',
    p4Badge:'Full-Stack', p4Title:'PulseBoard — Team Collaboration SaaS', p4Desc:'Mening mahsulot konseptim: Kanban, realtime chat, role permission va audit loglar.',
    projectLinkGit:'My GitHub', projectLinkDemo:'Request Demo',
    b1Cat:'CTF Write-up', b1Title:'Exploiting JWT None Algorithm — PicoCTF 2024', b1Desc:'JWT dagi "none" algoritmi xatosidan foydalanib autentifikatsiyani chetlab o`tish bo`yicha amaliy yozuv.', b1Tag1:'Medium', b1Tag2:'Web Exploit', b1Link:'Open CTF event',
    b2Cat:'Security', b2Title:'Blue Team Fundamentals — TryHackMe Notes', b2Desc:'Defensive lablardan qisqa qaydlar: alert triage, log tahlili, va boshlang`ich SOC checklist.', b2Tag1:'Beginner', b2Tag2:'Blue Team', b2Link:'Open platform',
    b3Cat:'OSINT', b3Title:'OSINT Recon Checklist from CTF Practice', b3Desc:'CTF tipidagi vazifalar uchun recon flow: subdomain topish, metadata tahlili va attack-surface xaritasi.', b3Tag1:'Hard', b3Tag2:'OSINT', b3Link:'Open CTF write-ups',
    b4Cat:'Full-Stack', b4Title:'MERN Realtime Patterns I Use in Projects', b4Desc:'O`zim ishlatadigan realtime patternlar: chat, notification va live dashboard widgetlar uchun WebSocket/SSE taqqoslash.', b4Tag1:'Intermediate', b4Tag2:'MERN', b4Link:'Open docs',
    statYears:'Yillik tajriba', statProjects:'Loyihalar', statCtf:'Yechilgan CTF',
    aboutTag:'01 / Men haqimda', aboutTitle:'Vebni quraman.<br>Kelajakni himoya qilaman.',
    contactTag:'05 / Aloqa', contactTitle:'Birga nimadir yarataylik',
    contactSubtitle:'To`liq stavka, frilans va security consulting uchun ochiqman. Remote-first.',
    contactOpen:'Ishga ochiqman',
    contactText:'Agar ishga olmoqchi bo`lsangiz, hamkorlik qilmoqchi bo`lsangiz yoki xavfsizlik masalasi bo`lsa — shu kanallar orqali bog`laning.',
    sendMessage:'XABAR YUBORISH →', messageSent:'XABAR YUBORILDI ✓',
    phrases:['Xavfsiz,\nbarqaror tizimlar quraman.','Himoya uchun hujum qilaman.\nQurish uchun himoya qilaman.','Vebni himoya qilaman,\nhar bir commit bilan.']
  },
  ru:{
    navAbout:'Обо мне', navSkills:'Навыки', navProjects:'Проекты', navBlog:'Блог', navContact:'Контакты',
    resume:'Резюме', mobileResume:'⬇ Скачать резюме',
    heroCurrent:'Сейчас: сертификация eJPT', heroAvailable:'Открыт к возможностям',
    heroSubtitle:'Full-Stack инженер и <span style="color:var(--gr)">специалист</span> по кибербезопасности',
    heroStack:'MERN Stack &bull; <span class="ra">CTF игрок</span> &bull; OSINT &bull; <span class="ra">Пентест</span>',
    heroViewProjects:'Смотреть проекты', heroDownloadCv:'Скачать CV', heroContact:'Контакты',
    skillsTag:'02 / Экспертиза', skillsTitle:'Технический арсенал', skillsSubtitle:'Инструменты и технологии, которые я использую для создания и защиты современных систем.',
    projectsTag:'03 / Работы', projectsTitle:'Избранные проекты', projectsSubtitle:'Системы production-уровня на стыке full-stack разработки и security research.',
    blogTag:'04 / Знания', blogTitle:'Блог и CTF разборы', blogSubtitle:'Глубокие материалы по security research, CTF и full-stack инженерии.',
    p1Badge:'Full-Stack', p1Title:'MercuryShop — Full-Stack Commerce', p1Desc:'Мой оригинальный full-stack концепт: MERN e-commerce платформа с админкой, checkout и аналитикой.',
    p2Badge:'OSINT', p2Title:'OSINT Atlas — Recon Suite', p2Desc:'Мой оригинальный OSINT концепт: сбор footprint, связывание сущностей и таймлайн расследования.',
    p3Badge:'Security', p3Title:'SentinelX — Security Monitoring', p3Desc:'Мой security-концепт: автоматизированный скан-пайплайн, приоритизация алертов и incident dashboard.',
    p4Badge:'Full-Stack', p4Title:'PulseBoard — Team Collaboration SaaS', p4Desc:'Мой продуктовый концепт: Kanban, realtime chat, role permissions и audit logs.',
    projectLinkGit:'My GitHub', projectLinkDemo:'Request Demo',
    b1Cat:'CTF Write-up', b1Title:'Exploiting JWT None Algorithm — PicoCTF 2024', b1Desc:'Практический разбор обхода аутентификации через уязвимость алгоритма "none" в JWT.', b1Tag1:'Medium', b1Tag2:'Web Exploit', b1Link:'Open CTF event',
    b2Cat:'Security', b2Title:'Blue Team Fundamentals — TryHackMe Notes', b2Desc:'Короткие заметки из defensive-лаб: triage алертов, анализ логов и базовый SOC checklist.', b2Tag1:'Beginner', b2Tag2:'Blue Team', b2Link:'Open platform',
    b3Cat:'OSINT', b3Title:'OSINT Recon Checklist from CTF Practice', b3Desc:'Recon-процесс для CTF задач: поиск субдоменов, анализ метаданных и карта attack-surface.', b3Tag1:'Hard', b3Tag2:'OSINT', b3Link:'Open CTF write-ups',
    b4Cat:'Full-Stack', b4Title:'MERN Realtime Patterns I Use in Projects', b4Desc:'Мои практические realtime-паттерны: WebSockets и SSE для чатов, уведомлений и live dashboard.', b4Tag1:'Intermediate', b4Tag2:'MERN', b4Link:'Open docs',
    statYears:'Лет опыта', statProjects:'Проектов', statCtf:'Решено CTF',
    aboutTag:'01 / Кто я', aboutTitle:'Создаю веб.<br>Защищаю будущее.',
    contactTag:'05 / Контакты', contactTitle:'Давайте создадим что-то вместе',
    contactSubtitle:'Открыт к фуллтайм, фрилансу и security-консалтингу. Remote-first.',
    contactOpen:'Открыт к работе',
    contactText:'Если вы нанимаете, хотите сотрудничать или у вас есть задача по безопасности — свяжитесь через любой из каналов.',
    sendMessage:'ОТПРАВИТЬ СООБЩЕНИЕ →', messageSent:'СООБЩЕНИЕ ОТПРАВЛЕНО ✓',
    phrases:['Создаю безопасные,\nмасштабируемые системы.','Взламываю, чтобы защищать.\nЗащищаю, чтобы создавать.','Защищаю веб,\ncommit за commit.']
  },
  en:{
    navAbout:'About', navSkills:'Skills', navProjects:'Projects', navBlog:'Blog', navContact:'Contact',
    resume:'Resume', mobileResume:'⬇ Download Resume',
    heroCurrent:'Currently: eJPT Certification', heroAvailable:'Available for opportunities',
    heroSubtitle:'Full-Stack Engineer & <span style="color:var(--gr)">Cybersecurity</span> Specialist',
    heroStack:'MERN Stack &bull; <span class="ra">CTF Player</span> &bull; OSINT &bull; <span class="ra">Penetration Testing</span>',
    heroViewProjects:'View Projects', heroDownloadCv:'Download CV', heroContact:'Contact',
    skillsTag:'02 / Expertise', skillsTitle:'Technical Arsenal', skillsSubtitle:'Tools and technologies I wield to build and secure modern systems.',
    projectsTag:'03 / Work', projectsTitle:'Selected Projects', projectsSubtitle:'Production-grade systems spanning full-stack development and security research.',
    blogTag:'04 / Knowledge', blogTitle:'Blog & CTF Write-ups', blogSubtitle:'Deep-dives into security research, CTF solutions, and full-stack engineering.',
    p1Badge:'Full-Stack', p1Title:'MercuryShop — Full-Stack Commerce', p1Desc:'My original full-stack concept: a MERN e-commerce platform with admin panel, checkout flow, and analytics.',
    p2Badge:'OSINT', p2Title:'OSINT Atlas — Recon Suite', p2Desc:'My original OSINT concept for footprint collection, entity correlation, and investigation timeline reports.',
    p3Badge:'Security', p3Title:'SentinelX — Security Monitoring', p3Desc:'My security-focused concept with automated scan pipeline, alert prioritization, and incident dashboard.',
    p4Badge:'Full-Stack', p4Title:'PulseBoard — Team Collaboration SaaS', p4Desc:'My own product concept with Kanban, realtime chat, role permissions, and audit logs.',
    projectLinkGit:'My GitHub', projectLinkDemo:'Request Demo',
    b1Cat:'CTF Write-up', b1Title:'Exploiting JWT None Algorithm — PicoCTF 2024', b1Desc:'A practical write-up of bypassing auth by abusing the JWT "none" algorithm weakness.', b1Tag1:'Medium', b1Tag2:'Web Exploit', b1Link:'Open CTF event',
    b2Cat:'Security', b2Title:'Blue Team Fundamentals — TryHackMe Notes', b2Desc:'Quick notes from defensive labs: alert triage, log analysis, and beginner SOC checklists.', b2Tag1:'Beginner', b2Tag2:'Blue Team', b2Link:'Open platform',
    b3Cat:'OSINT', b3Title:'OSINT Recon Checklist from CTF Practice', b3Desc:'A recon flow for CTF-style tasks: subdomain discovery, metadata analysis, and attack-surface mapping.', b3Tag1:'Hard', b3Tag2:'OSINT', b3Link:'Open CTF write-ups',
    b4Cat:'Full-Stack', b4Title:'MERN Realtime Patterns I Use in Projects', b4Desc:'Practical notes on using WebSockets vs SSE for chat, notifications, and live dashboard widgets.', b4Tag1:'Intermediate', b4Tag2:'MERN', b4Link:'Open docs',
    statYears:'Years Exp', statProjects:'Projects', statCtf:'CTF Solved',
    aboutTag:'01 / Who I Am', aboutTitle:'Building the Web.<br>Securing the Future.',
    contactTag:'05 / Contact', contactTitle:'Let\'s Build Something',
    contactSubtitle:'Available for full-time roles, freelance, and security consulting. Remote-first.',
    contactOpen:'Open to Work',
    contactText:'Whether you\'re hiring, collaborating, or have a security challenge — reach out through any of these channels.',
    sendMessage:'SEND MESSAGE →', messageSent:'MESSAGE SENT ✓',
    phrases:['Building secure,\nscalable systems.','Hacking to protect.\nProtecting to build.','Securing the web,\none commit at a time.']
  }
};
let activeLang='uz';
let phrases=translations[activeLang].phrases;
let pi=0,ci=0,del=false;
function setText(id,text,isHtml){
  const node=document.getElementById(id);
  if(!node)return;
  if(isHtml)node.innerHTML=text;
  else node.textContent=text;
}
function applyLanguage(lang){
  const t=translations[lang]||translations.en;
  activeLang=lang;
  phrases=t.phrases;
  pi=0;ci=0;del=false;
  setText('nav-about',t.navAbout); setText('mnav-about',t.navAbout);
  setText('nav-skills',t.navSkills); setText('mnav-skills',t.navSkills);
  setText('nav-projects',t.navProjects); setText('mnav-projects',t.navProjects);
  setText('nav-blog',t.navBlog); setText('mnav-blog',t.navBlog);
  setText('nav-contact',t.navContact); setText('mnav-contact',t.navContact);
  setText('resume-btn',t.resume); setText('m-resume-btn',t.mobileResume);
  setText('hero-current',t.heroCurrent); setText('hero-available',t.heroAvailable);
  setText('hero-subtitle',t.heroSubtitle,true); setText('hero-stack',t.heroStack,true);
  setText('hero-view-projects',t.heroViewProjects); setText('hero-download-cv',t.heroDownloadCv); setText('hero-contact',t.heroContact);
  setText('skills-tag',t.skillsTag); setText('skills-title',t.skillsTitle); setText('skills-subtitle',t.skillsSubtitle);
  setText('projects-tag',t.projectsTag); setText('projects-title',t.projectsTitle); setText('projects-subtitle',t.projectsSubtitle);
  setText('blog-tag',t.blogTag); setText('blog-title',t.blogTitle); setText('blog-subtitle',t.blogSubtitle);
  setText('p1-badge',t.p1Badge); setText('p1-title',t.p1Title); setText('p1-desc',t.p1Desc);
  setText('p2-badge',t.p2Badge); setText('p2-title',t.p2Title); setText('p2-desc',t.p2Desc);
  setText('p3-badge',t.p3Badge); setText('p3-title',t.p3Title); setText('p3-desc',t.p3Desc);
  setText('p4-badge',t.p4Badge); setText('p4-title',t.p4Title); setText('p4-desc',t.p4Desc);
  setText('p1-link1',t.projectLinkGit); setText('p1-link2',t.projectLinkDemo);
  setText('p2-link1',t.projectLinkGit); setText('p2-link2',t.projectLinkDemo);
  setText('p3-link1',t.projectLinkGit); setText('p3-link2',t.projectLinkDemo);
  setText('p4-link1',t.projectLinkGit); setText('p4-link2',t.projectLinkDemo);
  setText('b1-cat',t.b1Cat); setText('b1-title',t.b1Title); setText('b1-desc',t.b1Desc); setText('b1-tag1',t.b1Tag1); setText('b1-tag2',t.b1Tag2); setText('b1-link',t.b1Link);
  setText('b2-cat',t.b2Cat); setText('b2-title',t.b2Title); setText('b2-desc',t.b2Desc); setText('b2-tag1',t.b2Tag1); setText('b2-tag2',t.b2Tag2); setText('b2-link',t.b2Link);
  setText('b3-cat',t.b3Cat); setText('b3-title',t.b3Title); setText('b3-desc',t.b3Desc); setText('b3-tag1',t.b3Tag1); setText('b3-tag2',t.b3Tag2); setText('b3-link',t.b3Link);
  setText('b4-cat',t.b4Cat); setText('b4-title',t.b4Title); setText('b4-desc',t.b4Desc); setText('b4-tag1',t.b4Tag1); setText('b4-tag2',t.b4Tag2); setText('b4-link',t.b4Link);
  setText('stat-years',t.statYears); setText('stat-projects',t.statProjects); setText('stat-ctf',t.statCtf);
  setText('about-tag',t.aboutTag); setText('about-title',t.aboutTitle,true);
  setText('contact-tag',t.contactTag); setText('contact-title',t.contactTitle); setText('contact-subtitle',t.contactSubtitle);
  setText('contact-open',t.contactOpen); setText('contact-text',t.contactText);
  document.getElementById('bsb').textContent=t.sendMessage;
  document.documentElement.lang=lang;
  localStorage.setItem('portfolio_lang',lang);
  document.querySelectorAll('.lbtn').forEach(btn=>btn.classList.toggle('active',btn.dataset.lang===lang));
}
document.querySelectorAll('.lbtn').forEach(btn=>btn.addEventListener('click',()=>{playClick();applyLanguage(btn.dataset.lang);}));
applyLanguage(localStorage.getItem('portfolio_lang')||'uz');

const el=document.getElementById('thl');
function type(){
  const ph=phrases[pi];
  if(!del){
    el.innerHTML=ph.substring(0,ci).replace(/\n/g,'<br>');
    if(ci<ph.length){ci++;playKey();setTimeout(type,68+Math.random()*42);}
    else{del=true;setTimeout(type,2500);}
  } else {
    if(ci>0){ci--;el.innerHTML=ph.substring(0,ci).replace(/\n/g,'<br>');setTimeout(type,26);}
    else{del=false;pi=(pi+1)%phrases.length;setTimeout(type,350);}
  }
}
setTimeout(type,800);

const tbd=document.getElementById('tbd');
let booted=false;
const boot=[
  {t:'cmd',p:'$ ',x:'./initialize --env=production --secure'},
  {t:'out',p:'',x:'[  0.001] Kernel: Linux 6.1.0-kali-amd64'},
  {t:'out',p:'',x:'[  0.009] Loading firewall rules...'},
  {t:'ok', p:'',x:'[  0.021] ✓ 248 firewall rules loaded'},
  {t:'ok', p:'',x:'[  0.034] ✓ VPN tunnel established'},
  {t:'warn',p:'',x:'[  0.046] ⚠ Honeypot listening on :8080'},
  {t:'ok', p:'',x:'[  0.059] ✓ Encrypted volumes mounted'},
  {t:'ok', p:'',x:'[  0.071] ✓ All systems operational'},
  {t:'out',p:'',x:''},
  {t:'acc',p:'',x:'Welcome back, Abubakr. Stay stealthy. 🔐'},
  {t:'out',p:'',x:''},
  {t:'cmd',p:'$ ',x:'whoami'},
  {t:'acc',p:'',x:'abubakr — Full-Stack Engineer & Cybersecurity Specialist'},
  {t:'out',p:'',x:''},
  {t:'cmd',p:'$ ',x:'cat .skills'},
  {t:'acc',p:'',x:'[MERN Stack] [Pen Testing] [OSINT] [CTF] [Docker]'},
  {t:'out',p:'',x:''},
  {t:'out',p:'',x:'Commands: whoami | skills | projects | blog | contact | help'},
];
let bi=0;
function aLine(cls,p,x){
  const d=document.createElement('div'); d.className='tl '+(cls||'');
  if(p){d.innerHTML='<span class="tp">'+p+'</span><span class="tx2">'+x+'</span>';}
  else{const s=document.createElement('span');s.className='tx2';s.textContent=x;d.appendChild(s);}
  tbd.appendChild(d); tbd.scrollTop=tbd.scrollHeight;
}
function aInput(){
  const r=document.createElement('div'); r.className='tir';
  r.innerHTML='<span style="color:var(--gr);font-family:var(--mono);font-size:.75rem;flex-shrink:0">$ </span><input class="ti" id="ti" placeholder="type a command..." autocomplete="off" spellcheck="false">';
  tbd.appendChild(r); tbd.scrollTop=tbd.scrollHeight;
  const i=document.getElementById('ti');
  i.addEventListener('keydown',e=>{if(e.key==='Enter'){const v=i.value.trim();r.remove();if(v)runCmd(v);else aInput();}else playKey();});
}
const cmds={
  whoami:['Abubakr','Full-Stack Engineer | Cybersecurity & OSINT Enthusiast','Remote · Open to opportunities worldwide'],
  skills:['Frontend: React, Next.js, TypeScript, Tailwind CSS','Backend:  Node.js, Express.js, MongoDB, Redis','Security: Burp Suite, Metasploit, Nmap, Wireshark','OSINT:    Maltego, Shodan, theHarvester, Recon-ng'],
  projects:['1. SecureVault       — Auth Platform (MERN + Redis)','2. OsintMapper       — Recon & Network Mapping','3. NetScan Dashboard — Vulnerability Scanner','4. CollabSpace       — Real-time SaaS','','→ Scroll to #projects for details'],
  blog:['Latest:','• Exploiting JWT None Algorithm — PicoCTF 2024','• Building Secure REST APIs: JWT to Rate Limiting','• Digital Footprint Mapping: OSINT Walkthrough','• WebSockets vs SSE in MERN','','→ Scroll to #blog'],
  contact:['Email:     abubakrabduvohidov22@gmail.com','GitHub:    github.com/Abubakr-code','LinkedIn:  linkedin.com/in/alexcipher','TryHackMe: tryhackme.com/p/alexcipher'],
  help:['Commands:','  whoami    — About me','  skills    — Skill set','  projects  — Portfolio','  blog      — Write-ups','  contact   — Get in touch','  ls        — List files','  date      — Current time','  clear     — Clear terminal','  exit      — Quit session'],
  ls:['  drwxr-xr-x  projects/','  drwxr-xr-x  writeups/','-rw-r--r--  resume.pdf','-rw-r--r--  skills.json','-rw-------  .secrets (permission denied)'],
  date:[new Date().toString()],
  clear:null,
  exit:['Session terminated. Stay secure! 👾'],
  pwd:['/home/Abubakr/portfolio'],
  'sudo su':['[sudo] password:','Sorry, privilege escalation denied 😄'],
  'cat .secrets':['cat: .secrets: Permission denied — nice try 😏'],
  'ls -la':['total 48','drwxr-xr-x projects/','drwxr-xr-x writeups/','-rw-r--r-- resume.pdf','-rw------- .secrets'],
};
function runCmd(v){
  aLine('cmd','$ ',v);
  const k=v.toLowerCase().trim();
  if(k==='clear'){tbd.innerHTML='';aInput();return;}
  const res=cmds[k];
  if(res){res.forEach((l,i)=>setTimeout(()=>{aLine('acc','',l);tbd.scrollTop=tbd.scrollHeight;},i*55));setTimeout(aInput,res.length*55+180);}
  else{aLine('err','','bash: '+v+': command not found. Type "help".');setTimeout(aInput,200);}
}
function bootNext(){
  if(bi>=boot.length){aInput();return;}
  const item=boot[bi++]; aLine(item.t,item.p,item.x);
  if(item.t==='cmd')playKey();
  setTimeout(bootNext,item.t==='cmd'?85:item.x===''?55:38);
}
const tObs=new IntersectionObserver(en=>{if(en[0].isIntersecting&&!booted){booted=true;bootNext();tObs.disconnect();}},{threshold:.15});
tObs.observe(document.getElementById('tcard'));

const io=new IntersectionObserver(en=>{
  en.forEach(e=>{
    if(!e.isIntersecting)return;
    e.target.classList.add('vs');
    e.target.querySelectorAll('.sbf').forEach(b=>setTimeout(()=>{b.style.transform='scaleX('+b.dataset.w+')';b.classList.add('an');},280));
  });
},{threshold:.09,rootMargin:'0px 0px -30px 0px'});
document.querySelectorAll('.fu,.fl2,.stg').forEach(item=>io.observe(item));

document.querySelectorAll('.sc').forEach(c=>{
  c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');c.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%');});
});

document.querySelectorAll('#cfn,#cfe,#cfs,#cfm').forEach(item=>item.addEventListener('input',playKey));
const contactForm=document.getElementById('contact-form');
if(contactForm){
  contactForm.addEventListener('submit',()=>{
    playClick();
    const b=document.getElementById('bsb');
    b.textContent=translations[activeLang].messageSent;
    b.style.cssText='background:rgba(0,255,65,.12);color:var(--gr);border:1px solid var(--gr)';
  });
}

document.querySelectorAll('.nl,.bg,.bo,.plk,.cl2,.nb').forEach(item=>item.addEventListener('click',playClick));

const secs=document.querySelectorAll('section[id]');
const nls=document.querySelectorAll('.nl');
new IntersectionObserver(en=>{en.forEach(e=>{if(e.isIntersecting)nls.forEach(l=>l.classList.toggle('ac',l.getAttribute('href')==='#'+e.target.id));});},{threshold:.35}).observe&&secs.forEach(s=>new IntersectionObserver(en=>{en.forEach(e=>{if(e.isIntersecting)nls.forEach(l=>l.classList.toggle('ac',l.getAttribute('href')==='#'+s.id));});},{threshold:.35}).observe(s));

setTimeout(()=>document.querySelector('.hs')?.classList.add('vs'),450);
setTimeout(()=>document.querySelector('.hph')?.classList.add('vs'),300);
document.getElementById('tcard').classList.add('vs');
})();
