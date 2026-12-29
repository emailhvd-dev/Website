'use client';
import {useEffect,useRef} from 'react';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import ProcessArt from './ProcessArt';

const steps=[
  ['Discover','We learn your goals, your audience and what they scroll past.','#D85A24'],
  ['Strategize','Research becomes a direction, a script and a calendar.','#6844B8'],
  ['Create','Lights on. Shoots, design and builds happen here.','#167D68'],
  ['Refine','We cut, grade and tighten it with your feedback.','#2859B8'],
  ['Launch & Grow','It goes live, we measure it, and we improve the next one.','#D85A24'],
];

export default function ProcessTimeline(){
  const root=useRef<HTMLElement>(null);
  useEffect(()=>{
    gsap.registerPlugin(ScrollTrigger);
    const el=root.current!, mm=gsap.matchMedia();
    mm.add('(min-width:1024px) and (min-height:600px) and (prefers-reduced-motion:no-preference)',()=>{
      const cards=el.querySelectorAll('.card'), chips=el.querySelectorAll<HTMLButtonElement>('.chip');
      const show=(p:number)=>{
        const i=Math.min(4,Math.floor(p*5));
        el.style.setProperty('--p',String(p));
        cards.forEach((c,n)=>c.classList.toggle('on',n===i));
        chips.forEach((c,n)=>c.classList.toggle('on',n===i));
      };
      el.classList.add('pinned'); show(0);
      const st=ScrollTrigger.create({trigger:el,start:'top top',end:'+=300%',pin:true,refreshPriority:1,invalidateOnRefresh:true,onUpdate:s=>show(s.progress)});
      chips.forEach((c,n)=>c.onclick=()=>{
        const targetTop=st.start+(st.end-st.start)*(n+.5)/5;
        if(window.__hvdLenis){window.__hvdLenis.scrollTo(targetTop);}else{window.scrollTo({top:targetTop,behavior:'smooth'});}
      });
      return ()=>el.classList.remove('pinned');
    },el);
    return ()=>mm.revert();
  },[]);
  return <section id="process" data-header-theme="cobalt" ref={root} className="pt">
    <style>{css}</style>
    <div className="pt-in">
      <h2>There’s a method to our chaos.</h2>
      <div className="deck">{steps.map(([t,line,color],i)=>
        <article className="card" key={t}>
          <div className="art"><ProcessArt i={i}/></div>
          <div><h3 style={{color}}>{t}</h3><p>{line}</p></div>
        </article>)}
      </div>
      <nav aria-label="Process stages"><i/>{steps.map(([t],i)=><button type="button" className="chip" key={t} style={{rotate:`${i%2?2:-2}deg`}}>{t}</button>)}</nav>
    </div>
  </section>;
}

const css=`
.pt{background:#2859B8;color:#FFF3E2;scroll-margin-top:72px;padding:120px clamp(20px,5vw,80px) 64px;display:flex;flex-direction:column;overflow:hidden}
.pt-in{width:100%;max-width:1440px;margin-inline:auto;display:flex;flex-direction:column;gap:32px}
.pt h2{font:400 clamp(40px,min(6vw,9vh),96px)/1 var(--font-anton),Anton,sans-serif;text-transform:uppercase;margin:0;text-wrap:balance}
.pt .deck{display:grid;gap:32px}
.pt .card{display:grid;gap:24px;align-items:center;background:#FFF3E2;color:#1A1A1A;padding:40px 28px;
 clip-path:polygon(0 2%,7% 0,18% 1.5%,31% 0,46% 1.8%,60% .3%,74% 2%,88% 0,100% 1.5%,99% 30%,100% 62%,98.8% 100%,86% 98%,72% 100%,57% 98.3%,41% 100%,27% 98%,12% 99.7%,0 98%,1% 66%,0 34%)}
.pt .art svg{display:block;width:100%;height:auto;max-height:46vh}
.pt h3{font:400 clamp(40px,5vw,80px)/1 var(--font-anton),Anton,sans-serif;text-transform:uppercase;margin:0 0 16px}
.pt h3:after{content:'';display:block;width:55%;height:8px;margin-top:8px;border-radius:50%;background:#D85A24;rotate:-2deg}
.pt p{font-size:clamp(18px,1.6vw,24px);line-height:1.5;max-width:30ch;margin:0}
.pt nav{display:none}
@media(min-width:768px){.pt .card{grid-template-columns:1.2fr 1fr}}
.pt.pinned{height:100svh;justify-content:center;padding-top:96px;padding-bottom:40px}
.pinned .card{grid-area:1/1;opacity:0;transform:translateY(60px) rotate(3deg);transition:.5s cubic-bezier(.16,1,.3,1);pointer-events:none}
.pinned .card.on{opacity:1;transform:none;pointer-events:auto}
.pinned nav{display:flex;justify-content:space-between;position:relative;padding-top:24px}
.pinned nav i{position:absolute;top:0;left:0;height:6px;width:100%;background:#D85A24;transform-origin:left;transform:scaleX(var(--p,0))}
.pt .chip{font:700 clamp(22px,2vw,32px) var(--font-caveat),Caveat,cursive;background:#FFF3E2;color:#1A1A1A;border:0;padding:6px 22px;cursor:pointer}
.pt .chip.on{background:#D85A24;color:#000;scale:1.1}
.pt .chip:focus-visible{outline:3px solid #fff;outline-offset:4px}
.pt svg *{transform-box:fill-box;transform-origin:center}
.pt .draw{stroke-dasharray:1;animation:draw .5s both}
.pt .pop{animation:pop .5s both cubic-bezier(.3,1.6,.5,1)}
.pt .scan{animation:scan 5s ease-in-out infinite}
.pt .bob{animation:bob 3s ease-in-out infinite}
.pt .spin{animation:spin 6s linear infinite}
.pt .blink{animation:blink 1.4s ease-in-out infinite}
.pt .grow{transform-origin:left;animation:grow .6s both}
.pt .sweep{animation:sweep 4s linear infinite}
.pt .rise{animation:rise 2.4s ease-out infinite both}
.pinned .card:not(.on) svg *{animation:none!important}
@keyframes draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes pop{from{opacity:0;transform:scale(.5)}}
@keyframes scan{33%{transform:translate(190px,10px)}66%{transform:translate(90px,70px)}}
@keyframes bob{50%{transform:translateY(-10px)}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes blink{50%{opacity:.15}}
@keyframes grow{from{transform:scaleX(0)}}
@keyframes sweep{to{translate:340px 0}}
@keyframes rise{from{opacity:0;transform:translateY(20px) scale(.5)}30%{opacity:1}to{opacity:0;transform:translateY(-80px)}}
@media(prefers-reduced-motion:reduce){.pt svg *{animation:none!important}}
`;
