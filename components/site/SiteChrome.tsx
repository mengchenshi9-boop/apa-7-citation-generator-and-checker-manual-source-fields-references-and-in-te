'use client'
import {usePathname} from 'next/navigation'
import {citationUI as u} from '@/lib/ui-strings'
import type {NativeRouteProps} from '../native/registry'
import {Footer} from '../Layout'
type Props=Pick<NativeRouteProps,'config'> & {currentPath?:string}
export function SiteHeader({config,currentPath}:Props){
 const pathname=usePathname()
 const links=config.nav.map(x=><a key={x.href} href={x.href} aria-current={(currentPath??pathname)===x.href?'page':undefined}>{x.label}</a>)
 return <><a className="skip" href="#main">{u.skip}</a><header className="mast"><div className="shell"><a href="/" className="brand"><img src={config.brandLogo||undefined} width="36" height="36" alt=""/>{u.brand}</a><nav>{links}</nav><details><summary>{u.menu}</summary><nav>{links}</nav></details></div></header></>
}
export function SiteFooter({config}:Pick<Props,'config'>){return <Footer smallprint={config.footerNote}><div className="foot">{config.footerGroups?.map(g=><div key={g.title}><strong>{g.title}</strong>{g.links.map(x=><a href={x.href} key={x.href}>{x.label}</a>)}</div>)}</div></Footer>}
