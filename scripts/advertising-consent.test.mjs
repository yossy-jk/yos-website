import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
import ts from 'typescript'
function load(file, modules = {}, globals = {}) {
 const exports = {}
 vm.runInNewContext(ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 }}).outputText, { exports, require: name => { assert.ok(modules[name], name); return modules[name] }, ...globals })
 return exports
}
const rules=load('src/lib/advertising-consent.ts')
const now=1800000000000
const plain=value=>JSON.parse(JSON.stringify(value))
test('missing, malformed, expired, future and unknown-version choices are denied',()=>{
 for(const value of [null,'bad','{}',JSON.stringify({version:1,google:'true',meta:true,savedAt:now}),rules.serialiseAdvertisingChoices({google:true,meta:true},now-rules.ADVERTISING_CHOICE_LIFETIME_MS),rules.serialiseAdvertisingChoices({google:true,meta:true},now+1),JSON.stringify({version:2,google:true,meta:true,savedAt:now})]) assert.deepEqual(plain(rules.parseAdvertisingChoices(value,now)),{google:false,meta:false})
})
test('providers are independent and Global Privacy Control overrides both',()=>{
 const record=rules.serialiseAdvertisingChoices({google:true,meta:false},now)
 assert.deepEqual(plain(rules.parseAdvertisingChoices(record,now)),{google:true,meta:false})
 assert.deepEqual(plain(rules.parseAdvertisingChoices(record,now,true)),{google:false,meta:false})
 assert.deepEqual(plain(rules.ADVERTISING_INTEGRATIONS_ACTIVE),{google:false,meta:false})
})
function fixture(gpc=false,storageFails=false) {
 let stored='',cookies='_gcl_au=synthetic; _gac_UA=synthetic; _fbp=synthetic; _ga=keep'
 const events=[],gtag=[],fbq=[],cleared=[],listeners={}
 const storage={getItem:()=>{if(storageFails)throw Error('blocked');return stored},setItem:(key,value)=>{if(storageFails)throw Error('blocked');stored=value}}
 const document={get cookie(){return cookies},set cookie(value){cleared.push(value)}}
 const preferences=load('src/lib/advertising-preferences.ts',{'./advertising-consent':rules},{window:{localStorage:storage,gtag:(...args)=>gtag.push(args),fbq:(...args)=>fbq.push(args),dispatchEvent:event=>events.push(event.type),addEventListener(name,fn){listeners[name]=fn},removeEventListener(name){delete listeners[name]}},navigator:{globalPrivacyControl:gpc},document,Event:class{constructor(type){this.type=type}}})
 return {preferences,gtag,fbq,events,cleared,stored:()=>stored, externalChange:value=>{stored=value;listeners.storage?.()}}
}
test('preferences save independently, without granting advertising or sending enquiry data',()=>{
 const f=fixture();f.preferences.saveAdvertisingChoices({google:true,meta:false})
 assert.deepEqual(plain(f.preferences.currentAdvertisingChoices()),{google:true,meta:false})
 assert.deepEqual(plain(f.gtag),[])
 assert.deepEqual(plain(f.fbq),[['consent','revoke']])
 assert.doesNotMatch(f.stored(),/email|phone|project|query|fragment|campaign/)
})
test('withdrawal denies Google and revokes Meta and clears only advertising cookies',()=>{
 const f=fixture();f.preferences.saveAdvertisingChoices({google:false,meta:false})
 assert.deepEqual(plain(f.gtag),[['consent','update',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'}]])
 assert.deepEqual(plain(f.fbq),[['consent','revoke']])
 assert.ok(f.cleared.some(value=>value.startsWith('_gcl_au=')))
 assert.ok(f.cleared.some(value=>value.startsWith('_gac_UA=')))
 assert.ok(f.cleared.some(value=>value.startsWith('_fbp=')))
 assert.ok(f.cleared.every(value=>!value.startsWith('_ga=')))
})
test('GPC refuses grants and blocked storage only retains the current page choice',()=>{
 const f=fixture(true);f.preferences.saveAdvertisingChoices({google:true,meta:true})
 assert.deepEqual(plain(f.preferences.currentAdvertisingChoices()),{google:false,meta:false})
 const restricted=fixture(false,true);restricted.preferences.saveAdvertisingChoices({google:false,meta:true})
 assert.deepEqual(plain(restricted.preferences.currentAdvertisingChoices()),{google:false,meta:true})
 assert.equal(restricted.stored(),'')
})

test('withdrawal in another tab updates preferences and revokes both providers',()=>{
 const f=fixture();f.preferences.saveAdvertisingChoices({google:true,meta:true})
 let notices=0;const unsubscribe=f.preferences.subscribeAdvertisingConsent(()=>notices++)
 f.externalChange('')
 assert.equal(notices,1)
 assert.deepEqual(plain(f.preferences.currentAdvertisingChoices()),{google:false,meta:false})
 assert.equal(f.gtag.at(-1)[2].ad_personalization,'denied')
 assert.deepEqual(plain(f.fbq.at(-1)),['consent','revoke'])
 unsubscribe()
})
