import React from 'react'
import {beginEntrance} from './pass-motion.js'
import './business.css'

// A continuous cut through every layer. The bottom corner and thumb notch
// have the same silhouette on the print, laminated edge and floor shadow.
const shape='M9 0H112L130 16Q146 31 162 16L180 0H311Q320 0 320 9V175Q320 184 311 184H22L0 162V9Q0 0 9 0Z'

export function BusinessMaterials(){
 return <svg className="sx-paints" aria-hidden="true" width="0" height="0"><defs>
  <clipPath id="sx-print"><path d={shape}/></clipPath>
  <clipPath id="sx-photo" clipPathUnits="objectBoundingBox"><path d="M.49 0H.95Q1 0 1 .05V.98L.04 .41Q-.04 .36 .04 .30Z"/></clipPath>
  <linearGradient id="sx-paper" x2=".95" y2=".75">
   <stop stopColor="var(--sx-high)"/><stop offset=".58" stopColor="var(--sx-ridge)"/><stop offset="1" stopColor="var(--sx-low)"/>
  </linearGradient>
  <linearGradient id="sx-ice" x1="0" y1=".1" x2="1" y2=".95">
   <stop stopColor="var(--sx-blue)"/><stop offset=".72" stopColor="var(--sx-ice)"/><stop offset="1" stopColor="var(--sx-blue)"/>
  </linearGradient>
  <linearGradient id="sx-edge" x2=".79" y2=".72">
   <stop stopColor="#40618a"/><stop offset=".3" stopColor="#cbdcee"/>
   <stop offset=".55" stopColor="#769bc5"/><stop offset="1" stopColor="#223c62"/>
  </linearGradient>
  <linearGradient id="sx-ink" x1="0" y1="0" x2="1" y2=".5">
   <stop stopColor="#071832"/><stop offset=".5" stopColor="#102d54"/><stop offset="1" stopColor="#020e23"/>
  </linearGradient>
  <linearGradient id="sx-wash" x1="0" y1=".6" x2="1" y2=".1">
   <stop stopColor="#03112a" stopOpacity=".95"/><stop offset=".48" stopColor="#03112a" stopOpacity=".78"/><stop offset="1" stopColor="#0d2949" stopOpacity=".04"/>
  </linearGradient>
  <radialGradient id="sx-stud" cx=".35" cy=".2" r=".78">
   <stop stopColor="white"/><stop offset=".43" stopColor="#b6d6f9"/><stop offset="1" stopColor="#607fa2"/>
  </radialGradient>
  <pattern id="sx-quilt" patternUnits="userSpaceOnUse" width="42" height="42">
   <path d="M-1 0L42 43M0 43L43 0" fill="none" stroke="#010718" strokeWidth="2.8"/>
   <path d="M-1 -1L42 42M0 42L43 -1" fill="none" stroke="#a9c9e8" strokeWidth=".85"/>
   <circle cx="21" cy="21" r="2.55" fill="url(#sx-stud)"/>
   {[0,42].flatMap(x=>[0,42].map(y=><circle key={x+'-'+y} cx={x} cy={y} r="2.55" fill="url(#sx-stud)"/>))}
  </pattern>
 </defs></svg>
}

function Cut({face}){
 return <svg viewBox="0 0 320 184" className={'sx-cut sx-'+face+'-cut'} preserveAspectRatio="none" aria-hidden="true">
  <path className="sx-outline" d={shape} fill={face==='shadow'?'var(--sx-shadow)':'url(#sx-'+face+')'}/>
  {face==='paper'&&<g clipPath="url(#sx-print)">
   <path d="M0 162L22 184V169Q22 162 15 162Z" fill="url(#sx-ice)" opacity=".72"/>
   <rect rx="7" x="202" y="107" width="57" height="57" transform="rotate(45 230.5 135.5)" fill="url(#sx-ice)"/>
   <rect rx="7" x="247" y="152" width="57" height="57" transform="rotate(45 275.5 180.5)" fill="var(--sx-corner)"/>
  </g>}
  {face==='ink'&&<g clipPath="url(#sx-print)">
   <path d={shape} fill="url(#sx-quilt)"/>
   <path d={shape} fill="url(#sx-wash)"/>
  </g>}
 </svg>
}

export function BusinessCard({item,index,select}){
 const {name,question,photo,crop,photoStyle}=item
 const [title,...subtitle]=name.trim().split(/\s+/)
 return <button type="button" className="sx-choice" data-sx-index={index} data-long={title.length>7||undefined} onClick={event=>select(index,beginEntrance(event.currentTarget))} aria-label={name} aria-describedby={'sx-question-'+index}>
  <Cut face="shadow"/>
  <span className="sx-lift">
   <span className="sx-flip">
    {[0,1,2,3,4].map(layer=><Cut key={layer} face="edge"/>)}
    <span className="sx-business-front">
     <Cut face="paper"/>
     <span className="sx-window">{photo&&<img src={photo} alt="" draggable="false"
      style={{objectPosition:crop||'center',...photoStyle}}/>}</span>
     <b>{title}<span>{subtitle.join(' ')}</span></b>
    </span>
    <span className="sx-business-back">
     <Cut face="ink"/>
     <small>{name}</small>
     <b id={'sx-question-'+index}>{question}</b>
    </span>
   </span>
  </span>
 </button>
}
