import {Sections} from './Sections'
import {SiteHeader,SiteFooter} from '../site/SiteChrome'
import type {NativeRouteProps} from './registry'
export default function PricingPage(props:NativeRouteProps){return <><SiteHeader {...props}/><main id="main"><div className="shell"><h1>{props.content.h1}</h1><p>{props.content.heroText}</p><strong>Paid plans coming soon. Free checks are available now.</strong></div><Sections {...props}/></main><SiteFooter {...props}/></>}
