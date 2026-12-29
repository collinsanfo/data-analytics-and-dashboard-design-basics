import React, {useLayoutEffect, useMemo, useRef, useState} from 'react'
import {Choice, Icon} from './Controls.jsx'
import './results-table.css'

const missing = v => v == null || v === '' || (typeof v === 'number' && !Number.isFinite(v))
const collator = new Intl.Collator(undefined, {numeric:true, sensitivity:'base'})
function cell(row, column) {
  const value = row[column.key]
  if (missing(value)) return <span aria-label="Missing">—</span>
  return column.format ? column.format(value, row) : String(value)
}

// Keep this view state in the parent alongside filters so a detail visit can restore it.
export function ResultsTable({label='Results', rows, columns, rowKey=r=>r.id,
  metric, sample, selected, onOpen, pageSize=8, state, onChange}) {
  const container = useRef(null)
  const [compact, setCompact] = useState(true)
  const [identity, firstMeasure] = columns
  const find = key => columns.find(c=>c.key===key)
  const main = find(metric) || firstMeasure
  const order = find(state.sort) || main
  const asc = state.asc ?? order===identity
  const primary = order===identity ? main : order
  const hint = find(sample)===primary ? main : find(sample)
  const size = Math.max(1, Math.floor(pageSize))
  const pages = Math.ceil(rows.length/size)
  const page = Math.max(0, Math.min(state.page || 0, pages-1))
  const start = page*size
  const ordered = useMemo(()=>[...rows].sort((a,b)=>{
    const x = a[order.key], y = b[order.key]
    if (missing(x) || missing(y)) return Number(missing(x))-Number(missing(y))
    const result = typeof x==='number' && typeof y==='number' ? x-y : collator.compare(x,y)
    return asc ? result : -result
  }), [rows,order.key,asc])
  const shown = ordered.slice(start, start+size)
  const change = patch => onChange({...state,...patch})
  const sort = key => change({sort:key,asc:key===order.key ? !asc : key===identity.key,page:0,expanded:null})
  const move = delta => change({page:page+delta,expanded:null})
  const direction = asc ? 'ascending' : 'descending'
  const arrow = asc ? 'north' : 'south'
  useLayoutEffect(()=>{
    const node = container.current
    const fit = () => setCompact(node.clientWidth < Math.max(600, 188+116*(columns.length-1)))
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(node)
    return ()=>observer.disconnect()
  },[columns.length])

  const name = row => onOpen
    ? <button className="sa-result-open" type="button" onClick={()=>onOpen(row)}>{cell(row,identity)}<Icon name="chevron_right" size={17}/></button>
    : cell(row,identity)

  return <section className="sa-results" ref={container} aria-label={label}>
    {!rows.length ? <p role="status">No matching results. Try another selection.</p>
    : compact ? <>
      <div className="sa-result-tools">
        <Choice label={'Sort '+label+' by'} opts={columns.map(c=>[c.key,c.label])}
          icon="sort" value={order.key} on={key=>{if(key!==order.key)sort(key)}}/>
        <button type="button" className="sa-result-icon" onClick={()=>sort(order.key)}
          aria-label={'Sort '+(asc?'descending':'ascending')} title={'Currently '+direction}><Icon name={arrow}/></button>
      </div>
      {shown.map(row=>{
        const key=rowKey(row), open=key===state.expanded
        return <div className="sa-result-item" key={key} aria-current={key===selected || undefined}>
          <div className="sa-result-id">{name(row)}
            {hint && hint!==primary && <small>{hint.label} · {cell(row,hint)}</small>}
          </div>
          <div className="sa-result-main"><strong>{cell(row,primary)}</strong><small>{primary.label}</small></div>
          <button type="button" className="sa-result-icon" aria-expanded={open}
            aria-label={(open?'Hide':'Show')+' details for '+(row[identity.key]??key)}
            onClick={()=>change({expanded:open?null:key})}><Icon name="keyboard_arrow_down"/></button>
          {open && <dl>{columns.slice(1).map(c=><div key={c.key}><dt>{c.label}</dt><dd>{cell(row,c)}</dd></div>)}</dl>}
        </div>
      })}
    </> : <table aria-label={label}>
      <thead><tr>{columns.map(c=><th key={c.key} scope="col" aria-sort={c===order?direction:undefined}>
        <button type="button" onClick={()=>sort(c.key)}>{c.label}<Icon size={16} name={c===order?arrow:'unfold_more'}/></button>
      </th>)}</tr></thead>
      <tbody>{shown.map(row=><tr key={rowKey(row)} aria-current={rowKey(row)===selected || undefined}>
        <th scope="row">{name(row)}</th>
        {columns.slice(1).map(c=><td key={c.key} className={c===primary?'sa-result-value':undefined}>{cell(row,c)}</td>)}
      </tr>)}</tbody>
    </table>}
    {rows.length>0 && <div className="sa-result-pages">
      <span role="status">{start+1}–{start+shown.length} of {rows.length} {label}</span>
      {pages>1 && <>
        <button type="button" className="sa-result-icon" onClick={()=>move(-1)} disabled={page===0} aria-label="Previous page"><Icon name="keyboard_arrow_left"/></button>
        <button type="button" className="sa-result-icon" onClick={()=>move(1)} disabled={page===pages-1} aria-label="Next page"><Icon name="keyboard_arrow_right"/></button>
      </>}
    </div>}
  </section>
}
