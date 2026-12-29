import React, {useEffect, useId, useLayoutEffect, useRef, useState, useSyncExternalStore} from 'react'
import './filter-sheet.css'

const compact = '(max-width: 700px), (max-width: 960px) and (max-height: 510px)'
function listen(update) {
  const view = window.matchMedia(compact)
  view.addEventListener('change', update)
  return () => view.removeEventListener('change', update)
}
const matches = () => window.matchMedia(compact).matches
const serverDefault = () => false
export function useCompactDashboard() {
  return useSyncExternalStore(listen, matches, serverDefault)
}

const useLayout = typeof document === 'undefined' ? useEffect : useLayoutEffect

// Render directly alongside other actions. The dashboard owns the values and result count.
export function FilterSheet({children, active=0, title='Filters', summary='', count,
  reset, onOpen, columns=1, doneLabel='Done', resetLabel='Reset', accessibleLabel}) {
  const [open, setOpen] = useState(false)
  const button = useRef(null)
  const dialog = useRef(null)
  const menuWasOpen = useRef(false)
  const id = useId()
  const changed = Number(active) || 0
  const label = accessibleLabel || (changed ? title + ', ' + changed + ' active' : title)
  const close = () => setOpen(false)

  useLayout(() => {
    if (!open) return
    const el = dialog.current
    const anchor = button.current
    const view = window.visualViewport
    const fit = () => {
      if (!view) return
      el.style.setProperty('--sa-visible-height', view.height + 'px')
      el.style.setProperty('--sa-keyboard', Math.max(0, innerHeight - view.height - view.offsetTop) + 'px')
      const input = document.activeElement
      if (el.contains(input) && input.matches('input,textarea') && !input.closest('[popover]')) {
        input.scrollIntoView({block:'nearest'})
      }
    }
    fit()
    el.showModal()
    el.querySelector('.sa-done').focus({preventScroll:true})
    view?.addEventListener('resize', fit)
    view?.addEventListener('scroll', fit)
    return () => {
      view?.removeEventListener('resize', fit)
      view?.removeEventListener('scroll', fit)
      el.close()
      if (anchor?.isConnected) anchor.focus({preventScroll:true})
    }
  }, [open])

  return <>
    <button ref={button} className="sa-filter-button" type="button" aria-label={label}
      aria-haspopup="dialog" aria-expanded={open} aria-controls={open ? id : undefined}
      title={summary ? title + ' · ' + summary : title}
      onClick={() => { onOpen?.(); setOpen(true) }}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.85" strokeLinecap="round" aria-hidden="true">
        <path d="M3 7h3m5 0h10M3 17h10m5 0h3"/>
        <circle cx="8.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/>
      </svg>
      {changed > 0 && <span aria-hidden="true">{changed}</span>}
    </button>
    {open && <dialog ref={dialog} className="sa-filter-sheet" id={id} aria-labelledby={id+'-heading'}
      onCancel={e => { e.preventDefault(); close() }}
      onKeyDown={e => {
        if (e.key !== 'Escape') return
        e.stopPropagation()
        if (!e.defaultPrevented) { e.preventDefault(); close() }
      }}
      onPointerDownCapture={e => {
        menuWasOpen.current = !!e.currentTarget.querySelector('[aria-haspopup="listbox"][aria-expanded="true"]')
      }}
      onClick={e => { if (e.target === e.currentTarget && !menuWasOpen.current) close() }}>
      <div className="sa-filter-body">
        <header><h2 id={id+'-heading'}>{title}</h2>
          <button type="button" className="sa-done" onClick={close}>{doneLabel}</button>
        </header>
        <div className="sa-filter-fields" data-columns={columns}>{children}</div>
        {(reset || count != null) && <footer>
          {reset && <button type="button" onClick={reset} disabled={!changed}>{resetLabel}</button>}
          <span role="status" aria-atomic="true">{count}</span>
        </footer>}
      </div>
    </dialog>}
  </>
}
