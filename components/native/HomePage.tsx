import {Sections} from './Sections'
import {HeroTool} from '../Layout'
import {SiteHeader,SiteFooter} from '../site/SiteChrome'
import type {NativeRouteProps} from './registry'
import {citationUI} from '@/lib/ui-strings'
import Checker from './Checker'
export default function HomePage(props:NativeRouteProps){return <><SiteHeader {...props}/><main id="main"><HeroTool title={props.content.h1}><Checker u={citationUI}/></HeroTool><Sections {...props}/></main><SiteFooter {...props}/></>}
