import type {
  Project,
  Slide,
  TitleContent,
  BulletsContent,
  StatsContent,
  CardsContent,
  TimelineContent,
} from "@/types";

function renderSlideHTML(slide: Slide, theme: Project["theme"]): string {
  const isDark =
    theme.bgColor.startsWith("#0") || theme.bgColor.startsWith("#1");
  const glass = isDark ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.85)";
  const glassBorder = isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.08)";

  switch (slide.type) {
    case "title": {
      const c = slide.content as TitleContent;
      return `
      <div class="gradient-mesh">
        <div class="blob" style="width:500px;height:500px;top:-100px;right:-100px;background:${theme.accentColor};opacity:0.15;"></div>
        <div class="blob" style="width:300px;height:300px;bottom:-80px;left:-60px;background:${theme.accentColor2};opacity:0.12;"></div>
      </div>
      <canvas class="particle-canvas" style="position:absolute;inset:0;z-index:1;"></canvas>
      <div class="content" style="text-align:center;">
        <div class="reveal" style="font-size:80px;margin-bottom:1rem;animation:float 3s ease-in-out infinite;">${c.emoji}</div>
        <h1 class="reveal" style="font-family:'${theme.fontDisplay}',serif;font-size:clamp(2.5rem,6vw,4.5rem);font-weight:900;background:linear-gradient(135deg,${theme.accentColor},${theme.accentColor2});-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;margin-bottom:1rem;">${c.title}</h1>
        <p class="reveal" style="font-size:1.2rem;color:${isDark ? "rgba(255,255,255,0.6)" : "rgba(0,0,0,0.5)"};letter-spacing:0.2em;text-transform:uppercase;">${c.subtitle}</p>
      </div>`;
    }
    case "bullets": {
      const c = slide.content as BulletsContent;
      return `
      <div class="gradient-mesh">
        <div class="blob" style="width:350px;height:350px;top:-80px;right:-80px;background:${theme.accentColor};opacity:0.08;"></div>
      </div>
      <div class="content">
        <h2 class="reveal" style="font-family:'${theme.fontDisplay}',serif;font-size:clamp(1.8rem,4vw,2.8rem);font-weight:700;color:${theme.textColor};margin-bottom:1.5rem;">${c.heading}</h2>
        <ul style="list-style:none;space-y:0.75rem;">
          ${c.bullets.map((b, i) => `<li class="reveal" style="display:flex;align-items:flex-start;gap:12px;margin-bottom:12px;color:${theme.textColor};font-size:1.1rem;"><span style="width:8px;height:8px;border-radius:50%;background:${theme.accentColor};margin-top:7px;flex-shrink:0;display:block;"></span>${b}</li>`).join("")}
        </ul>
      </div>`;
    }
    case "stats": {
      const c = slide.content as StatsContent;
      return `
      <div class="gradient-mesh">
        <div class="blob" style="width:400px;height:400px;top:-100px;left:-100px;background:${theme.accentColor};opacity:0.1;"></div>
        <div class="blob" style="width:300px;height:300px;bottom:-60px;right:-60px;background:${theme.accentColor2};opacity:0.08;"></div>
      </div>
      <div class="content">
        <h2 class="reveal" style="font-family:'${theme.fontDisplay}',serif;font-size:clamp(1.8rem,4vw,2.8rem);font-weight:700;color:${theme.textColor};margin-bottom:2rem;text-align:center;">${c.heading}</h2>
        <div class="reveal" style="display:grid;grid-template-columns:repeat(${c.stats.length},1fr);gap:1.5rem;">
          ${c.stats
            .map(
              (s) => `
            <div style="background:${glass};backdrop-filter:blur(12px);border:1px solid ${glassBorder};border-radius:16px;padding:1.5rem;text-align:center;">
              <div data-count="${s.value}" data-suffix="${s.suffix || ""}" style="font-size:2.8rem;font-weight:900;color:${theme.accentColor};font-variant-numeric:tabular-nums;">${s.value}${s.suffix || ""}</div>
              <div style="font-size:0.9rem;color:${isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)"};margin-top:0.5rem;">${s.label}</div>
            </div>`,
            )
            .join("")}
        </div>
      </div>`;
    }
    case "cards": {
      const c = slide.content as CardsContent;
      return `
      <div class="gradient-mesh">
        <div class="blob" style="width:350px;height:350px;top:-80px;right:-80px;background:${theme.accentColor};opacity:0.08;"></div>
      </div>
      <div class="content">
        <h2 class="reveal" style="font-family:'${theme.fontDisplay}',serif;font-size:clamp(1.8rem,4vw,2.8rem);font-weight:700;color:${theme.textColor};margin-bottom:1.5rem;">${c.heading}</h2>
        <div class="reveal" style="display:grid;grid-template-columns:repeat(${Math.min(c.cards.length, 3)},1fr);gap:1rem;">
          ${c.cards
            .map(
              (card) => `
            <div style="background:${glass};backdrop-filter:blur(12px);border:1px solid ${glassBorder};border-radius:16px;padding:1.5rem;transition:transform 0.3s;" onmouseover="this.style.transform='translateY(-4px)'" onmouseout="this.style.transform='translateY(0)'">
              <div style="font-size:2rem;margin-bottom:0.75rem;">${card.emoji}</div>
              <div style="font-weight:600;color:${theme.textColor};margin-bottom:0.25rem;">${card.title}</div>
              <div style="font-size:0.875rem;color:${isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)"};">${card.description}</div>
            </div>`,
            )
            .join("")}
        </div>
      </div>`;
    }
    case "timeline": {
      const c = slide.content as TimelineContent;
      return `
      <div class="gradient-mesh">
        <div class="blob" style="width:350px;height:350px;top:-80px;left:-80px;background:${theme.accentColor};opacity:0.08;"></div>
      </div>
      <div class="content">
        <h2 class="reveal" style="font-family:'${theme.fontDisplay}',serif;font-size:clamp(1.8rem,4vw,2.8rem);font-weight:700;color:${theme.textColor};margin-bottom:1.5rem;">${c.heading}</h2>
        <div style="position:relative;">
          ${c.items
            .map(
              (item, i) => `
            <div class="reveal" style="display:flex;gap:16px;margin-bottom:${i < c.items.length - 1 ? "1.5rem" : "0"};">
              <div style="display:flex;flex-direction:column;align-items:center;">
                <div style="width:14px;height:14px;border-radius:50%;background:${theme.accentColor};box-shadow:0 0 12px ${theme.accentColor}80;flex-shrink:0;margin-top:4px;"></div>
                ${i < c.items.length - 1 ? `<div style="width:2px;flex:1;background:${theme.accentColor}30;margin-top:4px;"></div>` : ""}
              </div>
              <div style="padding-bottom:${i < c.items.length - 1 ? "1rem" : "0"};">
                <span style="font-size:0.8rem;font-family:monospace;color:${theme.accentColor};">${item.date}</span>
                <div style="font-weight:600;color:${theme.textColor};font-size:1rem;">${item.title}</div>
                <div style="font-size:0.875rem;color:${isDark ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)"};">${item.description}</div>
              </div>
            </div>`,
            )
            .join("")}
        </div>
      </div>`;
    }
  }
}

export function exportToHTML(project: Project): string {
  const sorted = [...project.slides].sort((a, b) => a.order - b.order);
  const fontMap: Record<string, string> = {
    "Instrument Serif": "Instrument+Serif:ital@0;1",
    Inter: "Inter:wght@300..700",
    "Bebas Neue": "Bebas+Neue",
    "Plus Jakarta Sans": "Plus+Jakarta+Sans:wght@300..700",
    "DM Serif Display": "DM+Serif+Display",
    "DM Sans": "DM+Sans:wght@300..700",
    "Archivo Black": "Archivo+Black",
  };
  const fonts = [
    fontMap[project.theme.fontDisplay],
    fontMap[project.theme.fontBody],
  ]
    .filter(Boolean)
    .join("&family=");
  const glowRGB = hexToRGB(project.theme.accentColor);

  return `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width,initial-scale=1.0">
  <meta name="slides-format" content="viewport">
  <title>${project.title}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=${fonts}&display=swap" rel="stylesheet">
  <style>
    :root { --accent: ${project.theme.accentColor}; --accent2: ${project.theme.accentColor2}; --bg: ${project.theme.bgColor}; --text: ${project.theme.textColor}; --glow-color-rgb: ${glowRGB}; }
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { background: var(--bg); overflow: hidden; height: 100vh; width: 100vw; font-family: '${project.theme.fontBody}', sans-serif; color: var(--text); }
    .deck { width: 100vw; height: 100vh; position: relative; }
    .slide { position: absolute; top:0; left:0; width:100%; height:100%; background:var(--bg); display:flex; flex-direction:column; align-items:center; justify-content:center; opacity:0; transform:scale(0.95); transition:opacity 0.7s ease, transform 0.7s ease; pointer-events:none; overflow:hidden; }
    .slide.active { opacity:1; transform:scale(1); pointer-events:all; }
    .slide > .content { position:relative; z-index:2; width:100%; max-width:1000px; padding:clamp(1.5rem,4vw,4rem); }
    .nav-controls { position:fixed; bottom:24px; left:50%; transform:translateX(-50%); display:flex; align-items:center; gap:12px; z-index:100; background:rgba(255,255,255,0.06); backdrop-filter:blur(10px); padding:8px 20px; border-radius:40px; border:1px solid rgba(255,255,255,0.1); }
    .nav-btn { width:36px; height:36px; border:none; background:rgba(255,255,255,0.08); color:var(--accent); border-radius:50%; font-size:1.1rem; cursor:pointer; display:flex; align-items:center; justify-content:center; transition:background 0.3s; }
    .nav-btn:hover { background:rgba(255,255,255,0.15); }
    .slide-dots { display:flex; gap:6px; }
    .dot { width:8px; height:8px; border-radius:50%; background:rgba(255,255,255,0.2); cursor:pointer; transition:background 0.3s,transform 0.3s; }
    .dot.active { background:var(--accent); transform:scale(1.3); }
    .slide-counter { font-size:0.75rem; color:rgba(255,255,255,0.4); min-width:36px; text-align:center; }
    .reveal { opacity:0; transform:translateY(20px); }
    @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-15px)} }
    @keyframes float-slow { 0%{transform:translate(0,0) scale(1)} 25%{transform:translate(60px,-50px) scale(1.12)} 50%{transform:translate(-40px,40px) scale(0.9)} 75%{transform:translate(50px,20px) scale(1.08)} 100%{transform:translate(0,0) scale(1)} }
    @keyframes float-drift { 0%{transform:translate(0,0) scale(1)} 33%{transform:translate(-50px,-60px) scale(1.15)} 66%{transform:translate(40px,30px) scale(0.88)} 100%{transform:translate(0,0) scale(1)} }
    .gradient-mesh { position:absolute; inset:0; z-index:0; overflow:hidden; pointer-events:none; }
    .blob { position:absolute; border-radius:50%; filter:blur(80px); animation:float-slow 10s ease-in-out infinite; }
    .blob:nth-child(2) { animation:float-drift 14s ease-in-out infinite; }
    .slide::after { content:''; position:absolute; inset:0; z-index:1; pointer-events:none; background:radial-gradient(ellipse at center,transparent 50%,rgba(0,0,0,0.3) 100%); }
    .mouse-spotlight { position:fixed; inset:0; z-index:99; pointer-events:none; }
  </style>
</head>
<body>
<div class="mouse-spotlight"></div>
<div class="deck">
${sorted.map((slide, i) => `  <div class="slide${i === 0 ? " active" : ""}" data-slide="${i + 1}">\n    ${renderSlideHTML(slide, project.theme)}\n  </div>`).join("\n")}
</div>
<div class="nav-controls">
  <button class="nav-btn" onclick="changeSlide(-1)">&#8249;</button>
  <div class="slide-dots" id="dots"></div>
  <button class="nav-btn" onclick="changeSlide(1)">&#8250;</button>
  <span class="slide-counter" id="counter">1/${sorted.length}</span>
</div>
<script>
let current=1;const total=${sorted.length};
const dotsEl=document.getElementById('dots'),counterEl=document.getElementById('counter');
for(let i=1;i<=total;i++){const d=document.createElement('div');d.className='dot'+(i===1?' active':'');d.onclick=()=>goToSlide(i);dotsEl.appendChild(d);}
function goToSlide(n){const prev=document.querySelector('.slide.active'),next=document.querySelector('.slide[data-slide="'+n+'"]');if(prev)prev.classList.remove('active');if(next){next.classList.add('active');animateSlide(next);}current=n;updateNav();}
function changeSlide(d){let n=current+d;if(n<1)n=total;if(n>total)n=1;goToSlide(n);}
function updateNav(){document.querySelectorAll('.dot').forEach((d,i)=>d.classList.toggle('active',i+1===current));counterEl.textContent=current+'/'+total;}
document.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key===' '){e.preventDefault();changeSlide(1);}if(e.key==='ArrowLeft'){e.preventDefault();changeSlide(-1);}});
let tx=0;document.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;});
document.addEventListener('touchend',e=>{const d=tx-e.changedTouches[0].clientX;if(Math.abs(d)>50)changeSlide(d>0?1:-1);});
function animateSlide(slide){slide.querySelectorAll('.reveal').forEach((el,i)=>{el.style.transition='none';el.style.opacity='0';el.style.transform='translateY(20px)';el.offsetHeight;const delay=i*0.08;el.style.transition='opacity 0.35s ease '+delay+'s, transform 0.35s ease '+delay+'s';el.style.opacity='1';el.style.transform='translateY(0)';});animateEffects(slide);}
function animateEffects(slide){slide.querySelectorAll('[data-count]:not(.counted)').forEach(el=>{el.classList.add('counted');const t=parseInt(el.dataset.count),suf=el.dataset.suffix||'';let c=0;const step=t/40;const tmr=setInterval(()=>{c+=step;if(c>=t){c=t;clearInterval(tmr);}el.textContent=Math.round(c).toLocaleString()+suf;},30);});}
document.addEventListener('mousemove',e=>{const s=document.querySelector('.mouse-spotlight');if(s)s.style.background='radial-gradient(600px circle at '+e.clientX+'px '+e.clientY+'px, rgba(${glowRGB},0.06), transparent 40%)';});
(function(){const canvases=document.querySelectorAll('.particle-canvas');canvases.forEach(canvas=>{if(!canvas)return;const ctx=canvas.getContext('2d');canvas.width=canvas.offsetWidth||window.innerWidth;canvas.height=canvas.offsetHeight||window.innerHeight;const rgb='${glowRGB}';const [r,g,b]=rgb.split(',').map(Number);const pts=Array.from({length:55},()=>({x:Math.random()*canvas.width,y:Math.random()*canvas.height,vx:(Math.random()-.5)*.3,vy:(Math.random()-.5)*.3,size:Math.random()*2.5+.8,alpha:Math.random()*.35+.1}));let mx=-1000,my=-1000;canvas.addEventListener('mousemove',e=>{const rc=canvas.getBoundingClientRect();mx=e.clientX-rc.left;my=e.clientY-rc.top;});(function anim(){ctx.clearRect(0,0,canvas.width,canvas.height);pts.forEach(p=>{const dx=p.x-mx,dy=p.y-my,dist=Math.sqrt(dx*dx+dy*dy);if(dist<120){const f=(120-dist)/120*2;p.vx+=(dx/dist)*f*.1;p.vy+=(dy/dist)*f*.1;}p.vx*=.98;p.vy*=.98;p.x+=p.vx;p.y+=p.vy;if(p.x<0)p.x=canvas.width;if(p.x>canvas.width)p.x=0;if(p.y<0)p.y=canvas.height;if(p.y>canvas.height)p.y=0;ctx.beginPath();ctx.arc(p.x,p.y,p.size,0,Math.PI*2);ctx.fillStyle='rgba('+r+','+g+','+b+','+p.alpha+')';ctx.fill();});requestAnimationFrame(anim);})();});})();
try{animateSlide(document.querySelector('.slide.active'));}catch(e){}
</script>
</body>
</html>`;
}

function hexToRGB(hex: string): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `${r},${g},${b}`;
}
