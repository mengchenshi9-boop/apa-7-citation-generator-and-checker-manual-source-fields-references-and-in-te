import {Section} from '../Layout'
import {Sections,prose} from './Sections'
import {SiteHeader,SiteFooter} from '../site/SiteChrome'
import type {NativeRouteProps} from './registry'
export default function RefundsPage(props:NativeRouteProps){return <><SiteHeader {...props}/><main id="main"><Section level={1} title={props.content.h1}><p>{prose(props.content.heroText)}</p><a href="/contact/">Contact the owner</a></Section><Sections {...props}/></main><SiteFooter {...props}/></>}
