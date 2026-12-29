import React, {useId, useLayoutEffect, useRef, useState} from 'react'
import {createPortal} from 'react-dom'
import './info.css'

// Keep the panel outside card layout, overflow clips and transformed ancestors.
export function Info({label='Details', children}) {
 const id = 'info-' + useId().replace(/:/g,'')
 const trigger = useRef(null)
 const panel = useRef(null)
 const [open, show] = useState(false)
 const title = typeof label === 'string' ? label : 'Details'
 const close = (restore=false) => {
   show(false)
   if (restore) trigger.current?.focus({preventScroll:true})
 }
 useLayoutEffect(() => {
   if (!open) return
   const box = panel.current, button = trigger.current
   const doc = button.ownerDocument, win = doc.defaultView, visual = win.visualViewport
   doc.dispatchEvent(new CustomEvent('sa-open-info', {detail:button}))
   const place = () => {
     if (!button.isConnected) return
     const rect = button.getBoundingClientRect()
     const left = (visual?.offsetLeft || 0) + 10
     const top = (visual?.offsetTop || 0) + 10
     const right = left + Math.min(doc.documentElement.clientWidth, visual?.width || win.innerWidth) - 20
     const bottom = top + (visual?.height || win.innerHeight) - 20
     if (rect.bottom < top || rect.top > bottom || rect.left > right || rect.right < left) {
       close()
       return
     }
     const below = bottom - rect.bottom - 6, above = rect.top - top - 6
     box.style.width = Math.min(336, right - left) + 'px'
     const available = Math.max(above, below)
     box.style.maxHeight = Math.min(bottom-top, Math.max(104,available), 360) + 'px'
     const h = box.offsetHeight, w = box.offsetWidth
     const x = Math.max(left, Math.min(rect.left + rect.width/2 - w/2, right - w))
     const y = below >= h || below >= above ? rect.bottom + 6 : rect.top - 6 - h
     box.style.left = Math.round(x) + 'px'
     box.style.top = Math.round(Math.max(top,Math.min(y,bottom-h))) + 'px'
   }
   const outside = e => { if (!box.contains(e.target) && !button.contains(e.target)) close() }
   const other = e => { if (e.detail !== button) close() }
   const escape = e => {
     if (e.key === 'Escape' && !e.defaultPrevented) {
       e.preventDefault()
       e.stopPropagation()
       close(true)
     }
   }
   if (box.showPopover) box.showPopover()
   place()
   const observer = new ResizeObserver(place)
   observer.observe(box)
   observer.observe(button)
   doc.addEventListener('sa-open-info',other)
   doc.addEventListener('pointerdown',outside,true)
   doc.addEventListener('focusin',outside,true)
   doc.addEventListener('keydown',escape)
   win.addEventListener('resize',place)
   win.addEventListener('scroll',place,true)
   visual?.addEventListener('resize',place)
   visual?.addEventListener('scroll',place)
   box.focus({preventScroll:true})
   return () => {
     observer.disconnect()
     doc.removeEventListener('sa-open-info',other)
     doc.removeEventListener('pointerdown',outside,true)
     doc.removeEventListener('focusin',outside,true)
     doc.removeEventListener('keydown',escape)
     win.removeEventListener('resize',place)
     win.removeEventListener('scroll',place,true)
     visual?.removeEventListener('resize',place)
     visual?.removeEventListener('scroll',place)
     if (box.hidePopover && box.matches(':popover-open')) box.hidePopover()
   }
 },[open])
 if (!children) return null
 return <>
  <button type="button" ref={trigger} className="study-info" aria-haspopup="dialog"
    aria-expanded={open} aria-controls={open ? id : undefined} aria-label={'About '+title}
    onClick={e=>{e.stopPropagation();show(!open)}}>
   <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round">
    <circle cx="12" cy="12" r="9.25"/><path d="M12 11.4v5.1M12 7.6v.22"/>
   </svg>
  </button>
  {open && createPortal(
   <div ref={panel} id={id} role="dialog" aria-labelledby={id+'-heading'} aria-describedby={id+'-text'}
    className="sa-info-float" popover="manual" tabIndex={-1} onClick={e=>e.stopPropagation()}>
    <div className="sa-info-top">
     <strong id={id+'-heading'}>{title}</strong>
     <button type="button" aria-label="Close information" onClick={()=>close(true)}>
      <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="m5 5 10 10M5 15 15 5"/></svg>
     </button>
    </div>
    <div id={id+'-text'} className="sa-info-copy">{children}</div>
   </div>,trigger.current.ownerDocument.body)}
 </>
}
