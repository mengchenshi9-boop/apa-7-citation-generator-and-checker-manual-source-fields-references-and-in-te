'use client'
import {useState} from 'react'
import {ToolFrame,PrimaryAction} from '../Layout'
import type {citationUI} from '@/lib/ui-strings'
import {check,generate,type Finding} from './citations'
type U=typeof citationUI
type Values=Record<string,string>
const blank={body:'',refs:'',source:'journal'}
export default function Checker({u}:{u:U}){
 const [manual,mode]=useState(false),[v,set]=useState<Values>(blank),[backup,save]=useState<Values>(),[rows,show]=useState<Finding[]>(),[results,format]=useState<string[]>(),[error,warn]=useState(''),[busy,work]=useState(false),[notice,tell]=useState('')
 const [last,remember]=useState<Finding[]>(),[changes,compare]=useState<string[]>([])
 const [savedLast,stash]=useState<Finding[]>()
 function review(){
   const next=check(v.body,v.refs)
   const issues=(items:Finding[])=>new Map(items.filter(r=>r.kind!=='matched').map(r=>[r.kind+':'+r.key.toLowerCase(),r]))
   const before=issues(last||[]), now=issues(next)
   compare(last?[
     ...Array.from(now,([id,r])=>(before.has(id)?'Still present: ':'New: ')+r.key+' — '+u[r.kind]),
     ...Array.from(before).filter(([id])=>!now.has(id)).map(([,r])=>'Disappeared: '+r.key+' — '+u[r.kind])
   ]:[])
   remember(next);show(next)
 }
 const fields: (keyof U)[]=manual?['source','authors','date','title',...(v.source==='journal'?['journal','volume','issue','pages'] as const:v.source==='book'?['publisher','edition'] as const:['site'] as const),'link']:['body','refs']
 const optional=(id:string)=>['edition','issue'].includes(id)||id==='link'&&v.source!=='web'
 const missing=fields.find(k=>!optional(k)&&!v[k]?.trim())
 function reset(){warn('');show(undefined);format(undefined);tell('')}
 function run(){
 if(busy)return
 const bad=missing||(manual&&!/^(?:\d{4}[a-z]?(?:, .+)?|n\.d\.)$/i.test(v.date.trim())?'date':manual&&v.link&&!/^(?:https?:\/\/\S+|(?:doi:\s*)?10\.\d+\/\S+)$/i.test(v.link.trim())?'link':null)
 if(bad){warn(missing?u.add+u[missing]:bad==='date'?u.invalidDate:u.invalidLink);document.getElementById(bad)?.focus();return}
 work(true);warn('');tell('')
 setTimeout(()=>{try{if(manual)format(generate(Object.fromEntries(Object.entries(v).map(([k,s])=>[k,s.trim()]))));else review()}catch{warn(u.empty)}finally{work(false);requestAnimationFrame(()=>document.querySelector('[data-tool-output]')?.scrollIntoView({block:'nearest'}))}},80)
 }
 return <><ToolFrame id="tool" label={u.check} error="invalid_input" state={busy?'working':error?'error':rows||results?'result':'idle'}>
 <div className="paper" data-capability="draft-pairs" data-operation="draft-pairs" data-state={busy?'working':error?'error':rows||results?'success':'idle'}><div className="pairs">{fields.map(k=>{
 const props={id:k,'data-tool-input':k,name:k,value:v[k]||'',disabled:busy,onChange:(e:{target:{value:string}})=>{const value=e.target.value;reset();set(previous=>({...previous,[k]:value}))}}
 return <label key={k}>{u[k]}{optional(k)&&u.optional}{k==='source'?<select {...props}><option value="journal">{u.article}</option><option value="book">{u.book}</option><option value="web">{u.web}</option></select>:!manual||k==='authors'?<textarea {...props} rows={manual?2:9} placeholder={manual?u.authorHint:k==='body'?u.paste:u.entries}/>:<input {...props} placeholder={k==='date'?u.dateHint:undefined}/>}</label>})}</div>
 {error&&<p role="alert">{error}</p>}
 <PrimaryAction id={manual?'generate':'check'} data-jtbd-action="draft-pairs" data-tool-primary disabled={!!missing||busy} aria-disabled={!!missing||busy} onClick={run}>{busy?manual?u.busy:u.wait:missing?u.add+u[missing]:manual?u.create:u.check}</PrimaryAction>
 {(rows||results)&&<div data-tool-output="" className="report" aria-live="polite">{rows&&changes.map(change=><p key={change}>{change}</p>)}{rows&&!rows.some(r=>r.side==='body')&&<p>{u.empty}</p>}{rows?.map((r,i)=><article key={i}><strong>{u[r.kind]}: {r.key}</strong><p>{r.side==='body'?'Body':'Reference'} {u.line} {r.line}: {r.text}</p>{r.choices.map((s,j)=><p key={j}>{s}</p>)}</article>)}{results?.map((s,i)=><article key={i}><strong>{[u.reference,u.parenthetical,u.narrative][i]}</strong><p>{s}</p><button onClick={async()=>{try{await navigator.clipboard.writeText(s);tell(u.copied+' '+[u.reference,u.parenthetical,u.narrative][i])}catch{tell(u.failed)}}}>{u.copy}</button></article>)}{notice}</div>}
 <div className="controls"><button disabled={busy} id="manual" onClick={()=>{reset();mode(!manual)}}>{manual?u.check:u.create}</button><span>{u.privacy}</span>{(rows||results)&&<button onClick={()=>{reset();remember(undefined);set(blank);save(undefined);stash(undefined)}}>{u.clear}</button>}</div></div>
 </ToolFrame><section className="sample" data-shipsite-sample><h2>{u.example}</h2><p>{u.exampleBody}</p><p>{u.exampleRefs}</p>{check(u.exampleBody,u.exampleRefs).filter(x=>x.side==='body').map(x=><strong key={x.key}>{u[x.kind]}: {x.key}</strong>)}<button disabled={busy} onClick={()=>{reset();mode(false);remember(backup?savedLast:undefined);stash(backup?undefined:last);save(backup?undefined:v);set(backup||{...v,body:u.exampleBody,refs:u.exampleRefs});document.getElementById('tool')?.scrollIntoView()}}>{backup?u.undo:u.sample}</button></section></>
}
