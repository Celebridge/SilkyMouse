// Each path contains only synthetic positions sampled at 160 Hz on a 2× grid.
(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const en = document.documentElement.lang === 'en';
  const box = byId('player');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const seek = byId('seek'), play = byId('play');
  const rows = ['reference','output'].map(id => {
    const el = byId(id);
    return {el, svg:el.querySelector('svg'), arrow:el.querySelector('g'),
      trail:el.querySelector('path.track'), dots:el.querySelector('path.dots'),
      count:el.querySelector('output')};
  });
  let choice = 'sweep', buffer = '16', position = 0, last = 0;
  let running = !reduced.matches, inView = false, raf = 0, origin = null;
  const msPerFrame = 50; // 6.25 ms of source time played at 1/8 speed
  function render(index) {
    position = Math.min(last,Math.max(0,index));
    for(const row of rows) {
      const [x,y]=row.points[position];
      row.arrow.setAttribute('transform','translate('+x+' '+y+')');
      row.dots.setAttribute('d',row.marks[position]);
    }
    seek.value=String(position);
    byId('index').textContent=position+' / '+last;
    const current=(position*6.25).toFixed(2).replace(/\.?0+$/,'')||'0';
    byId('time').textContent=current+' ms';
    seek.setAttribute('aria-valuetext',(en?'Interval ':'第 ')+position+(en?' of ':' / ')+last+(en?'': ' 个间隔'));
  }
  function layout(reset) {
    const scene=SILKY_FRAMES.find(s=>s.scene===choice);
    const series=[scene.tracks.native,scene.tracks[buffer]];
    last=series[0].length-1;
    seek.max=String(last);
    box.dataset.scene=choice;
    const all=series.flat();
    const xs=all.map(p=>p[0]),ys=all.map(p=>p[1]);
    const x0=Math.min(...xs), x1=Math.max(...xs), y0=Math.min(...ys), y1=Math.max(...ys);
    const w=Math.max(120,rows[0].svg.clientWidth),h=rows[0].svg.clientHeight||90;
    const scale=Math.min((w-58)/Math.max(1,x1-x0),(h-52)/Math.max(1,y1-y0));
    const dx=(w-scale*(x1-x0)-14)/2,dy=(h-scale*(y1-y0)-16)/2;
    rows.forEach((row,i)=>{
      row.svg.setAttribute('viewBox','0 0 '+w+' '+h);
      row.points=series[i].map(([x,y])=>[(dx+(x-x0)*scale).toFixed(2),(dy+(y-y0)*scale).toFixed(2)]);
      let held=0, marks='';
      row.marks=row.points.map(([x,y],k)=>{
        if(k>0 && series[i][k][0]===series[i][k-1][0] && series[i][k][1]===series[i][k-1][1]) held++;
        else marks+='M'+x+' '+y+'h.01';
        return marks;
      });
      row.trail.setAttribute('d', 'M'+row.points.map(p=>p.join(' ')).join('L'));
      row.count.textContent=held+' / '+last;
    });
    byId('delay').textContent=buffer+' ms';
    byId('clip-note').textContent=byId('clip-'+choice).textContent;
    render(reset ? 0 : position);
    origin=null;
  }
  function draw(now) {
    raf=0;
    if(!running || !inView || document.hidden) return;
    if(origin===null) origin=now-position*msPerFrame;
    const elapsed=now-origin;
    if(elapsed>=last*msPerFrame+950) { origin=now; render(0); }
    else {
      const target=Math.min(last,Math.floor(elapsed/msPerFrame));
      if(position!==target) render(target);
    }
    raf=requestAnimationFrame(draw);
  }
  function update() {
    cancelAnimationFrame(raf); raf=0; origin=null;
    play.textContent=running?(en?'Pause':'暂停'):(en?'Play':'播放');
    if(running && inView && !document.hidden) raf=requestAnimationFrame(draw);
  }
  function stopAt(p) { running=false; render(p); update(); }
  function wireGroup(selector, apply) {
    const buttons=Array.from(document.querySelectorAll(selector));
    buttons.forEach(button=>button.addEventListener('click',()=>{
      buttons.forEach(b=>b.setAttribute('aria-pressed',b===button?'true':'false'));
      apply(button.value);
    }));
  }
  wireGroup('#scene button',value=>{choice=value; layout(true); if(!running) render(Math.round(last*.55)); update();});
  wireGroup('#buffer button',value=>{buffer=value; layout(false); update();});
  play.addEventListener('click',()=>{running=!running;if(running && position===last) render(0);update();});
  byId('back').addEventListener('click',()=>stopAt(position-1));
  byId('next').addEventListener('click',()=>stopAt(position+1));
  seek.addEventListener('input',()=>stopAt(Number(seek.value)));
  document.addEventListener('visibilitychange',update);
  reduced.addEventListener('change',()=>{if(reduced.matches)stopAt(position);});
  layout(true);render(Math.round(last*.46));update();
  new ResizeObserver(()=>layout(false)).observe(rows[0].svg);
  new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;update();},{threshold:0.05}).observe(box);
  box.classList.add('ready');
})();
document.querySelector('a[href="#safety"]').addEventListener('click', () => {
  document.getElementById('safety').open = true;
});
