import React from 'react'
import cuts from './cuts.json'
import {ModeToggle} from '../controls/ModeToggle.jsx'
import {beginEntrance, useEntrance} from './pass-motion.js'
import './chooser.css'
import './boarding.css'
import {BusinessCard,BusinessMaterials} from './BusinessCard.jsx'
import './compact.css'

// Both faces share the die cut and print. The edge layers travel with the piece.
function Materials(){
 return <svg className="sx-paints" aria-hidden="true" width="0" height="0"><defs>
  <linearGradient id="sx-front" x1=".2" y1="0" x2=".49" y2="1">
   <stop stopColor="var(--sx-high)"/>
   <stop offset=".08" stopColor="var(--sx-ridge)"/>
   <stop offset=".5" stopColor="var(--sx-mid)"/>
   <stop offset="1" stopColor="var(--sx-low)"/>
  </linearGradient>
  <linearGradient id="sx-reverse" x1="0" x2="1" y2=".43">
   <stop stopColor="var(--sx-reverse-start)"/><stop offset="1" stopColor="var(--sx-reverse-end)"/>
  </linearGradient>
  <linearGradient id="sx-fold-face" x1=".26" y1=".98" x2=".95" y2=".04">
   <stop stopColor="var(--sx-fold-light)"/><stop offset=".46" stopColor="var(--sx-fold-main)"/>
   <stop offset="1" stopColor="var(--sx-fold-shadow)"/>
  </linearGradient>
  <linearGradient id="sx-fold-inside" x1=".24" y1=".2" x2=".61" y2=".84">
   <stop stopColor="var(--sx-fold-shadow)"/><stop offset=".62" stopColor="var(--sx-fold-deep)"/>
   <stop offset="1" stopColor="var(--sx-fold-main)"/>
  </linearGradient>
  <linearGradient id="sx-fold-under" x1=".3" y1=".63" x2=".55" y2="1">
   <stop stopColor="var(--sx-fold-main)"/><stop offset=".5" stopColor="var(--sx-fold-deep)"/>
   <stop offset="1" stopColor="var(--sx-fold-shadow)"/>
  </linearGradient>
  <linearGradient id="sx-paper-shadow" x1="0" y1=".86" x2=".61" y2=".27">
   <stop stopColor="var(--sx-fold-shadow)" stopOpacity="0"/>
   <stop offset=".48" stopColor="var(--sx-fold-shadow)" stopOpacity=".15"/>
   <stop offset="1" stopColor="var(--sx-fold-shadow)" stopOpacity=".8"/>
  </linearGradient>
  <g id="sx-corner">
   <path d="M167 -16H395V196L244 112Z" fill="url(#sx-paper-shadow)"/>
   <path d="M185 -11H370V181L249 104Z" fill="var(--sx-fold-shadow)"/>
   <path d="M186 -11L229 53L283 -11Z" fill="url(#sx-fold-inside)"/>
   <path d="M238 103L366 38L383 186L299 152Z" fill="url(#sx-fold-under)"/>
   <path d="M238 103L310 135L339 181Z" fill="var(--sx-fold-main)"/>
   <path d="M238 103L287 -12H380L367 30Z" fill="url(#sx-fold-face)"/>
   <path d="M238 103L300 32L367 30Z" fill="var(--sx-fold-light)" opacity=".28"/>
   <path d="M238 103L287 -12M238 103L367 30" fill="none" stroke="var(--sx-fold-light)" strokeWidth="1.7" opacity=".92"/>
   <path d="M238 103L299 152" fill="none" stroke="var(--sx-fold-light)" strokeWidth="1" opacity=".74"/>
  </g>
  <g id="sx-folds">
   <use href="#sx-corner"/>
   <use href="#sx-corner" transform="translate(300 222) rotate(180)"/>
  </g>
  <pattern id="sx-triangles" patternUnits="userSpaceOnUse" width="32" height="27.7128">
   <path d="M2 2L13.5 8.5L2 15ZM18 12.5L29.5 19L18 25.5Z" fill="var(--sx-fold-light)"/>
   <path d="M14 12L3 18.5L14 25ZM30 2L19 8.5L30 15Z" fill="var(--sx-fold-main)"/>
  </pattern>
  <linearGradient id="sx-dissolve" x1="0" y1=".8" x2="1" y2=".24">
   <stop offset="0" stopColor="#fff" stopOpacity=".68"/>
   <stop offset=".36" stopColor="#fff" stopOpacity=".02"/>
   <stop offset=".55" stopColor="#fff" stopOpacity=".035"/>
   <stop offset=".82" stopColor="#fff" stopOpacity=".83"/>
   <stop offset="1" stopColor="#fff"/>
  </linearGradient>
  <mask id="sx-fade"><rect x="-85" y="-86" width="470" height="397" fill="url(#sx-dissolve)"/></mask>
  <g id="sx-facets"><rect mask="url(#sx-fade)" x="-80" y="-80" width="460" height="382" fill="url(#sx-triangles)"/></g>
  <filter id="sx-grain" width="100%" height="100%" x="0" y="0"><feTurbulence type="fractalNoise" baseFrequency=".69" numOctaves="3" stitchTiles="stitch"/></filter>
  <pattern id="sx-texture" width="112" height="112" patternUnits="userSpaceOnUse"><rect width="112" height="112" filter="url(#sx-grain)" opacity=".065"/></pattern>
  <linearGradient id="sx-edge" x2="1" y2=".23">
   <stop stopColor="var(--sx-fold-shadow)"/><stop offset=".19" stopColor="var(--sx-fold-light)"/>
   <stop offset=".37" stopColor="var(--sx-fold-deep)"/><stop offset=".68" stopColor="var(--sx-fold-shadow)"/>
   <stop offset=".85" stopColor="var(--sx-fold-deep)"/><stop offset="1" stopColor="var(--sx-fold-main)"/>
  </linearGradient>
  <linearGradient id="sx-bevel" x2=".27" y2="1">
   <stop stopColor="var(--sx-high)"/><stop offset=".35" stopColor="var(--sx-fold-light)"/>
   <stop offset=".81" stopColor="var(--sx-fold-deep)"/><stop offset="1" stopColor="var(--sx-fold-light)"/>
  </linearGradient>
 </defs></svg>
}

// The notches and perforation meet at the same height on all printed layers.
const ticketPath="M19 0H281Q300 0 300 19V154A13 13 0 0 0 300 180V203Q300 222 281 222H19Q0 222 0 203V180A13 13 0 0 0 0 154V19Q0 0 19 0Z"
function TicketPrint({face}){
 return <>
  {face==='front'?<>
    <rect width="300" height="13" fill="var(--sx-fold-main)"/>
    <path d="M248 0H300V13H235Z" fill="var(--sa-ticket-trim,var(--sx-fold-light))"/>
    <rect y="167" width="300" height="55" fill="url(#sx-reverse)"/>
   </>:<>
    <use className="sx-facets" href="#sx-facets"/>
    <rect y="167" width="300" height="55" fill="var(--sx-fold-shadow)"/>
   </>}
  <path d="M16 167H284" fill="none" stroke="var(--sx-fold-light)" strokeDasharray="5 6" strokeWidth="2"/>
 </>
}

function Piece({role,row,grid,face,ticket}){
 const printed=face==='front'||face==='reverse'
 const maskId='sx-mask-'+role+'-'+face
 return <svg viewBox="0 0 300 222" className={'sx-cut sx-'+face+'-cut'} preserveAspectRatio="none" aria-hidden="true">
  {printed&&<defs><clipPath id={maskId}><path className="sx-wide" d={row}/><path className="sx-square" d={grid}/></clipPath></defs>}
  <path className="sx-wide" d={row} fill={face==='shadow'?'var(--sx-shadow)':'url(#sx-'+face+')'}/>
  <path className="sx-square" d={grid} fill={face==='shadow'?'var(--sx-shadow)':'url(#sx-'+face+')'}/>
  {printed&&<g className="sx-art" clipPath={'url(#'+maskId+')'}>
   {ticket?<TicketPrint face={face}/>:face==='front'?<use className="sx-folds" href="#sx-folds"/>:<use className="sx-facets" href="#sx-facets"/>}
   <rect x="-80" y="-80" width="460" height="382" fill="url(#sx-texture)"/>
  </g>}
 </svg>
}


function Pass({item,index,select,ticket,stub}){
 const {name,question}=item
 const [first,...rest]=name.trim().split(/\s+/)
 const description='sx-question-'+index
 const shape={role:index,ticket,...(ticket?{row:ticketPath,grid:ticketPath}:cuts[index])}
 const tearoff=ticket&&<span className="sx-stub" aria-hidden="true">{item.stub||stub}</span>
 return <button type="button" className="sx-choice" data-sx-index={index}
   aria-label={name} aria-describedby={description}
   onClick={event=>select(index,beginEntrance(event.currentTarget))}>
  <Piece {...shape} face="shadow"/>
  <span className="sx-lift">
   <span className="sx-flip">
    {[0,1,2,3,4,5,6].map(layer=><Piece key={layer} {...shape} face="edge"/>)}
    <span className="sx-front">
     <Piece {...shape} face="front"/>
     <b><span>{first}</span>{rest.length>0&&<span>{rest.join(' ')}</span>}</b>{tearoff}
    </span>
    <span className="sx-back">
     <Piece {...shape} face="reverse"/>
     <small>{name}</small><b id={description}>{question}</b>{tearoff}
    </span>
   </span>
  </span>
 </button>
}

// Optional one-way flight for a transparent, side-facing aircraft. Keep the
// subject independent of the scene so the background and controls stay fixed.
function HeroSubject({src,flight,departing}){
 const ref=React.useRef(null)
 const motion=React.useRef(null)
 React.useLayoutEffect(()=>()=>{
  motion.current?.cancel()
 },[])
 React.useLayoutEffect(()=>{
  const el=ref.current
  const image=el.querySelector('img')
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)')
  const direction=flight==='right'?1:flight==='left'?-1:0
  function move(){
   // Read the current transform before cancelling a partially completed arrival.
   const pose=getComputedStyle(el).transform
   motion.current?.cancel()
   if(!direction||!el.animate||reduced.matches)return
   const {left,right,width}=el.getBoundingClientRect()
   const toLeft=right+width*.1
   const toRight=window.innerWidth-left+width*.1
   const enter=direction>0?toLeft:toRight
   const exit=direction>0?toRight:toLeft
   const distance=departing?exit:enter
   const climb=Math.min(distance*.29,window.innerHeight*(departing ? .29 : .39))
   const shift=departing?1:-1
   const edge={transform:'translate3d('+(shift*direction*distance)+'px,'+(-shift*climb)+'px,0) scale('+(departing?1.055:.67)+')'}
   motion.current=departing
    ?el.animate([{transform:pose},edge],{duration:departing.raised?630:890,easing:'cubic-bezier(.44,.02,.69,.69)',fill:'forwards'})
    :el.animate([edge,{transform:'translate3d(0,0,0) scale(1)'}],{duration:1240,easing:'cubic-bezier(.20,.59,.22,1)'})
  }
  // The hero can paint before a cold image decodes. Keep the aircraft off
  // screen until the image is ready and the container has settled for two frames.
  let cancelled=false,frame=0
  function cancelPending(){
   cancelled=true
   cancelAnimationFrame(frame)
   image.removeEventListener('load',ready)
  }
  function showStill(){
   motion.current?.cancel()
   el.style.visibility=''
  }
  function stop(){
   if(reduced.matches){cancelPending();showStill()}
  }
  function ready(){
   if(cancelled)return
   frame=requestAnimationFrame(()=>{
    frame=requestAnimationFrame(()=>{
     if(cancelled)return
     move()
     el.style.visibility=''
    })
   })
  }
  if(!direction||!el.animate||reduced.matches)showStill()
  else if(departing){
   // A quick selection during decoding must never flash the resting pose.
   if(el.style.visibility!=='hidden')move()
  }else{
   el.style.visibility='hidden'
   motion.current?.cancel()
   if(image.decode)image.decode().then(ready,()=>{
    if(!cancelled&&image.naturalWidth)showStill()
   })
   else if(image.complete&&image.naturalWidth)ready()
   else image.addEventListener('load',ready,{once:true})
  }
  reduced.addEventListener('change',stop)
  return ()=>{
   cancelPending()
   reduced.removeEventListener('change',stop)
  }
 },[src,flight,departing])
 return <div ref={ref} className="sx-subject" aria-hidden="true">
  <img src={src} alt="" draggable="false" fetchPriority="high"/>
 </div>
}

// Mount once per document. The parent owns the selected role and navigation.
export function StakeholderEntrance({
 menu,onEnter,roles,children,brand,logo,background,subject,flight,title,context,period,format='puzzle',
 caption,credits,appearance=<ModeToggle/>,heading='Choose a stakeholder',style
}){
 const {start,leaving,hero,destination,departing}=useEntrance(menu)
 function select(index,trip){
  if(!menu)return
  start(trip)
  onEnter(roles[index].role)
 }
 if(!Array.isArray(roles)||roles.length!==cuts.length)throw new Error('Supply three roles and the full dashboard, in that order.')
 return <>
  {(menu||leaving)&&<div ref={hero} className={leaving?'sx-depart':'sx-portal'}
    data-dashboard-layout={menu?'full-width':undefined} aria-hidden={leaving||undefined} style={style}>
   <section className="sx-launch" aria-label={brand+' '+title}>
    {background&&<img className="sx-background" src={background} alt=""/>}
    <div className="sx-scene">
     <div className="sx-theme">{appearance}</div>
     <div className="sx-hero">
      {subject&&<HeroSubject src={subject} flight={flight} departing={departing}/>}
      <div className="sx-brand">
       {logo&&<img className="sx-logo" src={logo} alt={brand}/>}
       <div className="sx-title">
        <strong>{context||!logo?<span>{context||brand}</span>:null}{(context||!logo)&&period&&<em/>}{period}</strong>
        <h1>{title}</h1>
       </div>
      </div>
     </div>
     <div className="sx-deck" data-format={format}>
      {format==='business'?<BusinessMaterials/>:<Materials/>}
      <h2 className="sx-heading" id="sx-choose">{heading}</h2>
      <div className="sx-roles" role="group" aria-labelledby="sx-choose">
       {roles.map((item,index)=>format==='business'
        ?<BusinessCard key={item.role} {...{item,index,select}}/>
        :<Pass key={item.role} {...{item,index,select}}
        ticket={format==='boarding'} stub={[context||brand,period].filter(Boolean).join(' · ')}/>)}
      </div>
     </div>
     <div className="sx-info"><span>{caption}</span>{credits}</div>
    </div>
   </section>
  </div>}
  {!menu&&<div ref={destination} className="sx-arrive" tabIndex={-1}>{children}</div>}
 </>
}
