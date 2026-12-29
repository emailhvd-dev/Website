const O='#D85A24',V='#6844B8',T='#167D68',B='#2859B8',K='#1A1A1A',C='#FFF3E2';
const d=(s:number)=>({animationDelay:`${s}s`});
const S={stroke:K,strokeWidth:4,strokeLinecap:'round' as const,strokeLinejoin:'round' as const};

export default function ProcessArt({i}:{i:number}){
  return <svg viewBox="0 0 480 340" role="presentation" {...S} fill="none">
    {i===0 && <>{/* Discover: a lens scans a wall of reels */}
      {[0,1,2,3,4,5,6,7].map(n=><g key={n} className="pop" style={d(n*.07)}>
        <rect x={60+(n%4)*95} y={40+Math.floor(n/4)*135} width="75" height="120" rx="12" fill={[V,T,B,O][(n*3)%4]}/>
        <path d={`M${90+(n%4)*95} ${85+Math.floor(n/4)*135}l22 14-22 14z`} fill={C}/></g>)}
      <g className="scan"><circle cx="150" cy="150" r="68" fill="#ffffff66" strokeWidth="14"/>
        <path d="M200 200l58 58" strokeWidth="24"/></g></>}
    {i===1 && <>{/* Strategize: the plan ticks itself off */}
      <rect x="100" y="30" width="280" height="285" rx="14" fill="#fff"/>
      <rect x="185" y="15" width="110" height="34" rx="8" fill={V}/>
      {[0,1,2,3].map(n=><g key={n}>
        <rect x="132" y={78+n*56} width="34" height="34" rx="6"/>
        <path className="draw" style={d(.3+n*.45)} pathLength={1} d={`M138 ${94+n*56}l10 11 24-28`} stroke={O} strokeWidth="8"/>
        <path className="draw" style={d(.4+n*.45)} pathLength={1} d={`M188 ${96+n*56}q40-9 80 0t80-2`}/></g>)}</>}
    {i===2 && <>{/* Create: camera rolling under a studio light */}
      <path className="blink" d="M400 40L250 130l20 120 190-130z" fill="#FFC65C" stroke="none" opacity=".5"/>
      <g className="bob"><path d="M135 100V65h120v35" strokeWidth="14"/>
        <rect x="80" y="100" width="250" height="160" rx="22" fill={K}/>
        <circle cx="205" cy="180" r="66" fill={B}/><circle cx="205" cy="180" r="40" fill={K} stroke={C}/>
        <circle className="spin" cx="205" cy="180" r="53" stroke={C} strokeDasharray="14 18"/>
        <path d="M330 140l60-28v110l-60-28z" fill={O}/><circle className="blink" cx="108" cy="126" r="11" fill="#ff3b30"/></g>
      <path d="M205 260v20l-55 45M205 280l55 45" strokeWidth="9"/></>}
    {i===3 && <>{/* Refine: a real editing timeline */}
      <rect x="40" y="35" width="400" height="270" rx="16" fill={K}/>
      <rect x="60" y="55" width="360" height="110" rx="8" fill={T}/>
      <path d="M60 165l95-70 60 45 70-60 135 85z" fill={B} stroke="none"/><circle cx="370" cy="90" r="18" fill={O}/>
      {[[70,90,O],[165,140,O],[310,95,O],[70,170,V],[250,155,V],[70,335,T]].map(([x,w,f],n)=>
        <rect key={n} className="grow" style={d(n*.12)} x={x as number} y={n<3?185:n<5?222:259} width={w as number} height="28" rx="6" fill={f as string} stroke="none"/>)}
      <g className="sweep"><path d="M70 175v120" stroke={C}/><path d="M60 170h20l-10 14z" fill={C} stroke={C}/></g></>}
    {i===4 && <>{/* Launch and grow: post goes out, reactions float up */}
      <rect x="160" y="25" width="160" height="295" rx="26" fill={K}/>
      <rect x="172" y="45" width="136" height="255" rx="14" fill={V}/>
      <path className="draw" pathLength={1} d="M188 265l35-45 30 18 40-90" stroke={C} strokeWidth="9"/>
      <path className="draw" style={d(.8)} pathLength={1} d="M270 152l24-6 4 26" stroke={C} strokeWidth="9"/>
      {[[90,250],[375,270],[115,140],[385,160]].map(([x,y],n)=><g key={n} transform={`translate(${x} ${y})`}>
        <g className="rise" style={d(n*.6)}><path d="M0 14C-34-8-18-36 0-18C18-36 34-8 0 14Z" fill={n%2?T:O}/></g></g>)}</>}
  </svg>;
}
