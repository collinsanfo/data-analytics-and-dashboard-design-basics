// The same small control runs inside the dashboard and on the offline launcher.
export function bindAppearance(button) {
 const key='stakeholder-analytics.appearance.v1'
 const media=window.matchMedia('(prefers-color-scheme: dark)')
 const read=()=>{try{return localStorage.getItem(key)}catch{return null}}
 let saved=read()
 const render=()=>{
  const manual=saved==='dark'||saved==='light'
  if(manual)button.dataset.mode=saved
  else delete button.dataset.mode
  const scheme=getComputedStyle(button).colorScheme
  const dark=manual?saved==='dark':scheme==='dark'||(scheme!=='light'&&media.matches)
  button.setAttribute('aria-checked',String(dark))
  button.title=dark?'Switch to light mode':'Switch to dark mode'
 }
 const save=mode=>{
  saved=mode
  try{
   if(mode)localStorage.setItem(key,mode)
   else localStorage.removeItem(key)
  }catch{}
  render()
 }
 const toggle=()=>save(button.getAttribute('aria-checked')==='true'?'light':'dark')
 const refresh=()=>{saved=read();render()}
 const sync=e=>{if(e.key===key||e.key===null)refresh()}
 // Yield to changes made from the app's original appearance picker.
 const sensor=button.querySelector('.sa-mode-sensor')
 let host
 const observe=()=>{
   const value=getComputedStyle(button).getPropertyValue('--sa-app-mode').trim()
   if(host!==undefined&&value&&value!==host)save(value==='system'?null:value)
   else render()
   if(value)host=value
 }
 const observer=new ResizeObserver(observe)
 observer.observe(sensor)
 button.addEventListener('click',toggle)
 window.addEventListener('storage',sync)
 window.addEventListener('pageshow',refresh)
 media.addEventListener('change',render)
 render()
 return ()=>{
  observer.disconnect()
  button.removeEventListener('click',toggle)
  window.removeEventListener('storage',sync)
  window.removeEventListener('pageshow',refresh)
  media.removeEventListener('change',render)
 }
}
