import type {NativeRouteProps} from './registry'
import {Faq,Section,Container} from '../Layout'
export function prose(text:string){return text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part,i)=>{const m=part.match(/^\[(.+)\]\((\/[^)]*|https?:[^)]+)\)$/);return m?<a key={i} href={m[2]}>{m[1]}</a>:part})}
export function Sections({content}:NativeRouteProps){return <article>{content.sections.map(section=><Section key={section.id} id={section.id} title={section.title}>{(section.body.split(/\s+/).length>110?section.body.split(/(?<=\.) (?=[A-Z])/):[section.body]).map((line,i)=><p key={i}>{prose(line)}</p>)}
{section.steps&&<figure className="ss-figure"><div className="ss-table-scroll"><table><tbody>{section.steps.map((s,i)=><tr key={s.title}><th scope="row">{i+1}. {s.title}</th><td>{prose(s.body)}</td></tr>)}</tbody></table></div></figure>}
{section.items?.map(item=><div key={item.title}><h3>{item.title}</h3><p>{prose(item.body)}</p></div>)}
{section.table&&<div className="ss-scroll" role="region" aria-label={section.title} tabIndex={0}><table><caption>{section.table.caption}</caption><thead><tr>{section.table.columns.map(c=><th key={c}>{c}</th>)}</tr></thead><tbody>{section.table.rows.map((r,i)=><tr key={i}>{r.cells.map((c,j)=><td key={j}>{prose(c)}</td>)}</tr>)}</tbody></table></div>}</Section>)}
{content.faq?.length?<Faq items={content.faq}/>:null}<Container>{content.ctas.map(c=><p key={c.href}><a href={c.href}>{c.label}</a></p>)}</Container></article>}
