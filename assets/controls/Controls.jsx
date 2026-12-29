import React,{useLayoutEffect,useRef,useId,useState} from 'react'
import symbols from './symbols.json'
import '@material/web/ripple/ripple.js'
import '@material/web/elevation/elevation.js'
import './controls.css'

export function Icon({name,size=19,cls=''}) {
 return <svg className={'sa-symbol '+cls} aria-hidden="true" focusable="false" width={size} height={size} viewBox="0 -960 960 960" fill="currentColor"><path d={symbols[name]||symbols.tune}/></svg>
}
const clean=s=>String(s??'').normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().trim()
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b))
export function Choice({label,value,on,opts,tone,icon="tune",searchable,searchLabel,leading,display,variant="list",className="",buttonClass="",triggerLabel}){
 const uid=useId().replace(/:/g,''),id='choices-'+uid,trigger=useRef(null),menu=useRef(null),list=useRef(null),query=useRef(null)
 const [open,show]=useState(false),[filter,setFilter]=useState(''),[hot,highlight]=useState(0)
 const add=variant==='add',calendar=variant==='calendar'
 const entries=opts.map(pair=>{const [key,name]=Array.isArray(pair)?pair:[pair,pair];return {key:String(key),name:String(name),value:key}})
 const selected=entries.find(x=>x.key===String(value))||entries[0]
 const items=add?entries.filter(v=>v.key!==''):entries
 const canSearch=searchable??(items.length>9&&!calendar)
 const needle=clean(filter)
 const visible=needle?items.filter(v=>clean(v.name+' '+v.key).includes(needle)):items
 const labelText=selected?.name??label
 const active=Math.min(visible.length-1,hot)
 const mark=icon
 const launch=(start='current',text='')=>{
  if(!items.length)return
  setFilter(text)
  highlight(start==='last'?items.length-1:start==='first'?0:Math.max(items.findIndex(v=>v.key===String(value)),0))
  show(true)
 }
 const close=restore=>{show(false);if(restore)trigger.current?.focus({preventScroll:true})}
 const choose=item=>{if(!item)return;close(true);on(item.value)}
 const place=()=>{
  const el=menu.current,b=trigger.current?.getBoundingClientRect()
  if(!el||!b)return
  const screen=window.visualViewport,w=screen?.width||window.innerWidth,h=screen?.height||window.innerHeight
  const sx=screen?.offsetLeft||0,sy=screen?.offsetTop||0
  if(b.bottom<sy||b.top>sy+h||b.right<sx||b.left>sx+w){show(false);return}
  const gap=7,edge=12
  const width=Math.min(w-edge*2,Math.max(b.width,canSearch?312:leading?256:calendar?246:230))
  const left=clamp(b.left+width+edge<=sx+w?b.left:b.right-width,sx+edge,sx+w-width-edge)
  const below=sy+h-b.bottom-gap-edge,above=b.top-sy-edge-gap
  const ideal=calendar?253:items.length*44+16+(canSearch?56:0)
  const up=below<Math.min(ideal,120)&&above>below
  const maxH=Math.min(402,Math.max(120,up?above:below),h-edge*2)
  Object.assign(el.style,{left:left+'px',width:width+'px',maxHeight:maxH+'px'})
  el.dataset.side=up?'above':'below'
  const top=clamp(up?b.top-gap-el.offsetHeight:b.bottom+gap,sy+edge,sy+h-el.offsetHeight-edge)
  el.style.top=top+'px'
  el.style.setProperty('--anchor',clamp(b.x+b.width/2-left,15,width-15)+'px')
 }
 useLayoutEffect(()=>{
  if(!open)return
  const el=menu.current
  if(el.showPopover&&!el.matches(':popover-open'))el.showPopover()
  else if(!el.showPopover){el.removeAttribute('popover');el.style.display='flex'}
  place()
  const dest=query.current||list.current
  dest?.focus({preventScroll:true})
  const dismiss=e=>{if(!el.contains(e.target)&&!trigger.current?.contains(e.target))show(false)}
  const shifted=e=>{if(!el.contains(e.target)&&e.target!==trigger.current)show(false)}
  const update=e=>{if(e?.target!==list.current)place()}
  const watch=window.visualViewport
  document.addEventListener('pointerdown',dismiss,true)
  document.addEventListener('focusin',shifted,true)
  window.addEventListener('resize',update)
  window.addEventListener('scroll',update,true)
  watch?.addEventListener('resize',update)
  watch?.addEventListener('scroll',update)
  return ()=>{
   document.removeEventListener('pointerdown',dismiss,true)
   document.removeEventListener('focusin',shifted,true)
   window.removeEventListener('resize',update)
   window.removeEventListener('scroll',update,true)
   watch?.removeEventListener('resize',update)
   watch?.removeEventListener('scroll',update)
   if(el.hidePopover&&el.matches(':popover-open'))el.hidePopover()
  }
 },[open])
 useLayoutEffect(()=>{
  if(!open||!list.current)return
  place()
  const area=list.current,node=area.children[active]
  if(node&&active>=0){
   const b=node.getBoundingClientRect(),a=area.getBoundingClientRect()
   if(b.top<a.top+2)area.scrollTop+=b.top-a.top-4
   else if(b.bottom>a.bottom-2)area.scrollTop+=b.bottom-a.bottom+4
  }
 },[open,active,filter,visible.length])
 const keys=e=>{
  if(e.isComposing)return
  const n=visible.length,k=e.key
  if(k==='Tab'){close(true);return}
  if(calendar&&['ArrowLeft','ArrowRight'].includes(k)){e.preventDefault();highlight(clamp(active+(k==='ArrowRight'?1:-1),0,n-1));return}
  if(calendar&&['ArrowUp','ArrowDown'].includes(k)){e.preventDefault();highlight(k==='ArrowDown'?(active===0?1:Math.min(active+3,n-1)):Math.max(0,active-3));return}
  if(!['Escape','Enter','ArrowDown','ArrowUp','Home','End','PageDown','PageUp',' '].includes(k)){
   if(!canSearch&&k.length===1){const next=visible.findIndex((v,i)=>i>active&&clean(v.name).startsWith(clean(k))),start=visible.findIndex(v=>clean(v.name).startsWith(clean(k)));if(start>=0)highlight(next<0?start:next)}
   return
  }
  if(canSearch&&[' ','Home','End'].includes(k))return
  e.preventDefault();e.stopPropagation()
  if(k==='Escape'){close(true);return}
  if(!n)return
  if(k==='Enter'||k===' ')choose(visible[active])
  else highlight(k==='Home'?0:k==='End'?n-1:k==='PageDown'?Math.min(n-1,active+6):k==='PageUp'?Math.max(0,active-6):(active+n+(k==='ArrowDown'?1:-1))%n)
 }
 const currentId=active<0?undefined:id+'-'+active
 return <div className={'sa-picker '+className} data-tone={tone||'normal'} data-control={label}>
  <button type="button" ref={trigger} className={"sa-select "+buttonClass} aria-label={label} aria-haspopup="listbox" aria-expanded={open} aria-controls={open?id:undefined} aria-describedby={id+'-value'} title={label+' · '+labelText} disabled={!items.length}
   onClick={()=>open?close(true):launch()} onKeyDown={e=>{
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();launch(e.key==='ArrowUp'?'last':'current')}
    else if(canSearch&&e.key.length===1&&e.key!==' '&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();launch('first',e.key)}
   }}>
   <md-ripple aria-hidden="true"/>
   {leading?.(selected?.value,true)??(mark?<Icon name={mark} size={18} cls='sa-leading'/>:null)}
   <span id={id+'-value'}>{triggerLabel??labelText}</span>
   {!add&&<Icon name="keyboard_arrow_down" size={18} cls="sa-disclosure"/>}
  </button>
  {open&&<div className={'sa-menu'+(calendar?' sa-cal':'')} popover="manual" ref={menu} data-tone={tone||'normal'} onKeyDown={keys} onClick={e=>e.stopPropagation()} data-reviewed-rows="true">
   <md-elevation aria-hidden="true"/>
   {canSearch&&<div className="sa-pick-search"><Icon name="search" size={20}/><input ref={query} type="text" role="combobox" autoComplete="off" autoCorrect="off" spellCheck={false} aria-label={'Search '+label.toLowerCase()} placeholder={searchLabel||'Search'} value={filter} aria-expanded="true" aria-controls={id} aria-activedescendant={currentId} aria-autocomplete="list" onChange={e=>{setFilter(e.target.value);highlight(0)}}/>
   {filter&&<button type="button" aria-label="Clear search" onPointerDown={e=>e.preventDefault()} onClick={()=>{setFilter('');highlight(0);query.current?.focus()}}><Icon name="close" size={18}/></button>}</div>}
   <div id={id} className="sa-options" ref={list} role="listbox" tabIndex={canSearch?-1:0} aria-label={label+' choices'} aria-activedescendant={canSearch?undefined:currentId}>
   {visible.map(({key,name},i)=>{
    const current=!add&&key===String(value)
    const title=display?.(visible[i].value,name)??name
    return <div key={key} id={id+'-'+i} role="option" aria-label={name} data-choice={key} aria-selected={current} data-active={active===i} className="sa-option"
     onMouseMove={()=>{if(active!==i)highlight(i)}} onMouseDown={e=>e.preventDefault()} onClick={()=>choose(visible[i])}>
     {leading?.(visible[i].value,false)}
     <span>{title}</span>{current&&<Icon name="check" cls="sa-option-tick" size={20}/>}
    </div>
   })}
   {!visible.length&&<div className="sa-no-match" role="status">{'No matches'}</div>}
   </div>
  </div>}
 </div>
}
export function Switch({label,value,on,opts,className=""}){
 const area=useRef(null),[highlight,update]=useState(null)
 const keys=opts.map(o=>Array.isArray(o)?o:[o,o])
 const current=keys.findIndex(([key])=>key===value)
 useLayoutEffect(()=>{
  const root=area.current
  const adjust=()=>{
   const active=root.querySelector('[aria-pressed=true]')
   if(!active)return
   const x=active.offsetLeft,y=active.offsetTop,w=active.offsetWidth,h=active.offsetHeight
   update(old=>old&&old.x===x&&old.y===y&&old.w===w&&old.h===h?old:{x,y,w,h})
  }
  adjust()
  const observer=new ResizeObserver(adjust)
  observer.observe(root);root.querySelectorAll('button').forEach(child=>observer.observe(child))
  return ()=>observer.disconnect()
 },[current,keys.length,label])
 return <div role="group" aria-label={label} className={"sa-switch "+className} ref={area} onKeyDown={e=>{
  if(['ArrowRight','ArrowLeft','Home','End'].includes(e.key)){
   e.preventDefault()
   const i=e.key==='Home'?0:e.key==='End'?keys.length-1:(current+keys.length+(e.key==='ArrowRight'?1:-1))%keys.length
   area.current.querySelectorAll('button')[i]?.focus();on(keys[i][0])
  }
 }}>
 {highlight&&<i aria-hidden="true" className="sa-segment-plate" style={{width:highlight.w,height:highlight.h,transform:'translate('+highlight.x+'px,'+highlight.y+'px)'}}/>}
 {keys.map(([key,name])=><button type="button" key={key} aria-pressed={key===value} onClick={()=>on(key)}><md-ripple aria-hidden="true"/>{name}</button>)}
 </div>
}
