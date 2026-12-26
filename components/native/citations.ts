export type Finding={kind:'missing'|'unused'|'ambiguous'|'matched'|'unknown',key:string,line:number,side:'body'|'refs',text:string,choices:string[]}
const norm=(s:string)=>s.normalize('NFC').toLowerCase().replace(/\band\b/g,'&').replace(/[.\s]/g,'')
const year='(?:[12]\\d{3}[a-z]?|n\\.d\\.)'
const names=(s:string)=>s.split(/\s*(?:;|\n|,?\s*&\s*|,\s*(?<=\.,)(?=\p{Lu}[^,]+,))\s*/u).map(x=>x.split(',')[0].trim()).filter(Boolean)
function short(a:string[],n=false){return a.length>2?a[0]+' et al.':a.join(n?' and ':' & ')}
export function check(body:string,refs:string){
 const rows:Finding[]=[]
 const add=(kind:Finding['kind'],key:string,line:number,side:Finding['side'],text:string,choices:string[]=[])=>rows.push({kind,key,line,side,text,choices})
 const list=refs.split('\n').flatMap((text,i)=>{
 if(!text.trim()||/^references\s*$/i.test(text.trim()))return []
 const m=text.match(new RegExp(`^(.+?)\\s*\\((${year})(?:,[^)]*)?\\)\\.?\\s+\\S`,'i'))
 if(!m){add('unknown',text,i+1,'refs',text);return []}
 const a=names(m[1].replace(/\.$/,'')), key=`${short(a)} (${m[2]})`
 return [{text,line:i+1,key,a,date:m[2],used:false}]
 })
 body.split('\n').forEach((sentence,i)=>{
 for(const m of sentence.matchAll(/\(([^()]*)\)/g)){
 for(const part of m[1].split(';')){
 const hit=part.trim().match(new RegExp(`^(?:(.+?),\\s*)?(${year})(?:,.*)?$`,'i'))
 if(!hit){if(/\d{4}|n\.d\./i.test(part))add('unknown',part,i+1,'body',sentence);continue}
 const prefix=sentence.slice(0,m.index).trimEnd()
 const narrative=prefix.match(/(?:\p{Lu}[\p{L}'’-]+(?:\s+(?:and |& |of )?\p{Lu}[\p{L}'’-]+)*(?: et al\.)?)$/u)?.[0]
 const author=hit[1]||narrative
 if(!author){add('unknown',part,i+1,'body',sentence);continue}
 const key=`${author} (${hit[2]})`
 const matches=list.filter(r=>norm(r.key)===norm(key))
 const candidates=matches.length?matches:list.filter(r=>norm(r.a[0])===norm(author.split(/ et al\.| and | & /)[0])&&r.date.slice(0,4)===hit[2].slice(0,4))
 candidates.forEach(r=>r.used=true)
 add(matches.length===1?'matched':candidates.length?'ambiguous':'missing',key,i+1,'body',sentence,candidates.map(r=>`${r.line}: ${r.text}`))
 }
 }
 })
 list.filter(r=>!r.used).forEach(r=>add('unused',r.key,r.line,'refs',r.text))
 return rows
}
export function generate(fields:Record<string,string>){
 const {source,date,title,publisher,journal,volume,issue,pages,site,edition,link}=fields
 const authors=fields.authors.split(/[;\n]/).map(s=>s.trim()).filter(Boolean), a=names(fields.authors)
 const by=authors.length>20?authors.slice(0,19).join(', ')+', … '+authors.at(-1):authors.length>1?authors.slice(0,-1).join(', ')+', & '+authors.at(-1):authors[0]
 const end=(s:string)=>/[.?!]$/.test(s)?s:s+'.'
 const suffix=source==='book'?(edition?` (${edition})`:'')+'. '+end(publisher):source==='journal'?`. ${journal}, ${volume}${issue?`(${issue})`:''}, ${pages.replace(/(\d)-(\d)/g,'$1–$2')}.`:'.'+(site&&site!==by?' '+end(site):'')
 const url=link?.replace(/^(?:doi:\s*)?(10\.\d+\/)/i,'https://doi.org/$1')
 const y=date.split(',')[0]
 return [end(by)+` (${date}). `+title.replace(/\.$/,'')+suffix+(url?' '+url:''),`(${short(a)}, ${y})`,`${short(a,true)} (${y})`]
}
