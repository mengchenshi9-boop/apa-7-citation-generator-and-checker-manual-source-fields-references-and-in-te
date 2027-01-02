'use client'
import {useState} from 'react'
import {Section} from '../Layout'
import {Sections,prose} from './Sections'
import {SiteHeader,SiteFooter} from '../site/SiteChrome'
import type {NativeRouteProps} from './registry'
export default function ContactPage(props:NativeRouteProps){return <><SiteHeader {...props}/><main id="main"><Section level={1} title={props.content.h1}><p>{prose(props.content.heroText)}</p><ContactForm/></Section><Sections {...props}/></main><SiteFooter {...props}/></>}
function ContactForm(){
 const [email,E]=useState(''),[message,M]=useState(''),[status,S]=useState('')
 const busy=status==='Sending…'
 return <form data-shipsite-contact onSubmit={async e=>{
 e.preventDefault();S('Sending…')
 try{const r=await fetch('/api/_site/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({email,message,path:location.pathname})});if(!r.ok||!(await r.json()).ok)throw Error();E('');M('');S('Message stored for the owner.')}
 catch{S('Delivery not confirmed. Please try again later.')}
 }}><p>Your email and message are kept until deletion. You can request deletion here.</p>
 <label>Reply email<input type="email" name="email" required disabled={busy} maxLength={254} value={email} onChange={e=>E(e.target.value)}/></label>
 <label>Message<textarea name="message" required disabled={busy} rows={6} maxLength={5000} value={message} onChange={e=>M(e.target.value)}/></label>
 <button type="submit" disabled={busy||!email.trim()||!message.trim()}>{busy?status:'Send message'}</button><p data-shipsite-status role="status" aria-live="polite">{status}</p></form>
}
