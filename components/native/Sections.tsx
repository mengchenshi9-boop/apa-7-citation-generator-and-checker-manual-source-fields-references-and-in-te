import type {NativeRouteProps} from './registry'
import {Faq} from '../Layout'
function prose(text:string){return text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part,i)=>{const m=part.match(/^\[(.+)\]\((\/[^)]*|https?:[^)]+)\)$/);return m?<a key={i} href={m[2]}>{m[1]}</a>:part})}
export function Sections({content}:NativeRouteProps){return <article className="shell">{content.sections.map(section=><section key={section.id} id={section.id}><h2>{section.title}</h2><p>{prose(section.body)}</p>
{section.steps&&<ol>{section.steps.map(s=><li key={s.title}><strong>{s.title}</strong> {prose(s.body)}</li>)}</ol>}
{section.items?.map(item=><div key={item.title}><h3>{item.title}</h3><p>{prose(item.body)}</p></div>)}
{section.table&&<div className="ss-scroll" role="region" aria-label={section.title} tabIndex={0}><table><caption>{section.table.caption}</caption><thead><tr>{section.table.columns.map(c=><th key={c}>{c}</th>)}</tr></thead><tbody>{section.table.rows.map((r,i)=><tr key={i}>{r.cells.map((c,j)=><td key={j}>{prose(c)}</td>)}</tr>)}</tbody></table></div>}</section>)}
{content.faq?.length?<Faq items={content.faq}/>:null}{content.ctas.map(c=><p key={c.href}><a href={c.href}>{c.label}</a></p>)}</article>}
