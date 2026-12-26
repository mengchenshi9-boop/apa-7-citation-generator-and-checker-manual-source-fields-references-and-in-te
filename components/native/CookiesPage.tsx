import {Section} from '../Layout'
import {Sections,prose} from './Sections'
import {SiteHeader,SiteFooter} from '../site/SiteChrome'
import type {NativeRouteProps} from './registry'
export default function CookiesPage(props:NativeRouteProps){return <><SiteHeader {...props}/><main id="main"><Section level={1} title={props.content.h1}><p>{prose(props.content.heroText)}</p><nav aria-label="Sections">{props.content.sections.map(s=><p key={s.id}><a href={"#"+s.id}>{s.title}</a></p>)}</nav></Section><Sections {...props}/></main><SiteFooter {...props}/></>}
