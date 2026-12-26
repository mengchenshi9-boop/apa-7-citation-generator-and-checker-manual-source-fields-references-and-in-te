import {Sections} from './Sections'
import {SiteHeader,SiteFooter} from '../site/SiteChrome'
import type {NativeRouteProps} from './registry'
export default function CookiesPage(props:NativeRouteProps){return <><SiteHeader {...props}/><main id="main"><div className="shell"><h1>{props.content.h1}</h1><p>{props.content.heroText}</p><nav aria-label="Sections">{props.content.sections.map(s=><p key={s.id}><a href={"#"+s.id}>{s.title}</a></p>)}</nav></div><Sections {...props}/></main><SiteFooter {...props}/></>}
