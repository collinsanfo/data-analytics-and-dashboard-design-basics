import React from 'react'

// Start rendering the destination on the click. The puzzle stays in view while
// its piece settles and the browser prepares the first frame of the dashboard.
export function beginEntrance(button){
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return null
 const flip=button.querySelector('.sx-flip')
 const transform=flip&&getComputedStyle(flip).transform
 const raised=transform&&transform!=='none'&&new DOMMatrixReadOnly(transform).m33<-.65
 return {index:Number(button.dataset.sxIndex),raised}
}

export function useEntrance(menu){
 const [trip,setTrip]=React.useState(null)
 const hero=React.useRef(null)
 const destination=React.useRef(null)
 const leaving=!!trip&&!menu
 const wasMenu=React.useRef(menu)
 const previous=React.useRef(null)
 const start=motion=>{
  const focused=hero.current?.querySelector('.sx-choice:focus-visible')
  previous.current=focused?.dataset.sxIndex
  setTrip(motion)
 }
 React.useLayoutEffect(()=>{
  if(menu===wasMenu.current||leaving)return
  wasMenu.current=menu
  if(menu&&previous.current!=null){
   hero.current?.querySelector('[data-sx-index="'+previous.current+'"]')?.focus({preventScroll:true})
  }else if(!menu){
   destination.current?.focus({preventScroll:true})
  }
 },[menu,leaving])
 React.useLayoutEffect(()=>{
  if(!leaving){
   if(menu&&trip)setTrip(null)
   return
  }
  const cover=hero.current
  const content=destination.current
  const scene=cover.querySelector('.sx-launch')
  const chosen=scene.querySelector('[data-sx-index="'+trip.index+'"]')
  const timers=[]
  const later=(fn,ms)=>timers.push(window.setTimeout(fn,ms))
  let frame=0,stopped=false
  const finish=()=>{
   if(stopped)return
   stopped=true
   setTrip(null)
  }
  function ended(event){
   if(event.target===scene&&event.animationName==='sx-away')finish()
  }
  function reveal(){
   if(stopped||cover.hasAttribute('data-moving'))return
   frame=requestAnimationFrame(()=>{
    if(stopped)return
    cover.setAttribute('data-moving','')
    later(finish,1100)
   })
  }
  cover.inert=true
  content.inert=true
  scene.addEventListener('animationend',ended)
  chosen.setAttribute('data-chosen','')
  scene.dataset.stage=trip.raised?'fall':'read'
  if(!trip.raised)later(()=>{scene.dataset.stage='fall'},380)

  // Decode visible artwork while the piece is moving. Never wait for distant
  // images, analytics queries or an arbitrary page-load event.
  const paint=new Promise(resolve=>{
   frame=requestAnimationFrame(()=>{frame=requestAnimationFrame(resolve)})
  })
  const artwork=Array.from(content.querySelectorAll('img')).slice(0,12)
  const decoded=Promise.allSettled(artwork.map(img=>img.decode?.()))
  const settled=new Promise(resolve=>later(resolve,trip.raised?175:505))
  const ready=Promise.race([decoded,new Promise(resolve=>later(resolve,320))])
  Promise.all([settled,ready,paint]).then(()=>{if(!stopped)reveal()})
  return ()=>{
   stopped=true
   timers.forEach(id=>window.clearTimeout(id))
   cancelAnimationFrame(frame)
   scene.removeEventListener('animationend',ended)
   cover.removeAttribute('data-moving')
   cover.inert=false
   content.inert=false
   chosen.removeAttribute('data-chosen')
   scene.removeAttribute('data-stage')
  }
 },[leaving,menu,trip])
 return {start,leaving,hero,destination,departing:leaving?trip:null}
}
