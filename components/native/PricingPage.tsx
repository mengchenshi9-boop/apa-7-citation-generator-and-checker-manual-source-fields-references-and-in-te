import {Section} from '../Layout'
import {Sections,prose} from './Sections'
import {SiteHeader,SiteFooter} from '../site/SiteChrome'
import type {NativeRouteProps} from './registry'
export default function PricingPage(props:NativeRouteProps){return <><SiteHeader {...props}/><main id="main"><Section level={1} title={props.content.h1}><p>{prose(props.content.heroText)}</p><strong>Paid plans coming soon. Free checks are available now.</strong></Section><Sections {...props}/></main><SiteFooter {...props}/></>}
