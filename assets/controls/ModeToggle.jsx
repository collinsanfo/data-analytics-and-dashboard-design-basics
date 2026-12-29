import React,{useLayoutEffect,useRef} from 'react'
import {bindAppearance} from './mode-controller.js'
import './mode-toggle.css'

export function ModeToggle(){
 const button=useRef(null)
 useLayoutEffect(()=>bindAppearance(button.current),[])
 return <button type="button" className="sa-appearance" ref={button} role="switch" aria-label="Dark mode">
  <i className="sa-mode-sensor" aria-hidden="true"/>
  <svg className="sa-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.25" fill="currentColor" stroke="none"/><path d="M12 2v2.2m0 15.6V22M2 12h2.2m15.6 0H22M4.93 4.93l1.56 1.56m11.02 11.02 1.56 1.56m0-14.14-1.56 1.56M6.49 17.51l-1.56 1.56"/></svg>
  <svg className="sa-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinejoin="round" aria-hidden="true"><path d="M20.9 14.2A9.2 9.2 0 0 1 9.8 3.1a9.1 9.1 0 1 0 11.1 11.1Z"/><path fill="currentColor" stroke="none" d="m17 2 1.1 3.4L21.5 6.5l-3.4 1.1L17 11l-1.1-3.4-3.4-1.1 3.4-1.1Z"/></svg>
 </button>
}
