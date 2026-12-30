import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
import ts from 'typescript'
const exports={}
vm.runInNewContext(ts.transpileModule(fs.readFileSync('src/lib/privacy-notice.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,{exports})
const now=1800000000000

test('notice acknowledgement expires and invalid or future records show the notice again',()=>{
 for(const raw of [null,'bad','{}',JSON.stringify({version:2,seenAt:now}),exports.serialisePrivacyNoticeAcknowledgement(now+1),exports.serialisePrivacyNoticeAcknowledgement(now-exports.PRIVACY_NOTICE_LIFETIME_MS)]) assert.equal(exports.validPrivacyNoticeAcknowledgement(raw,now),false)
 assert.equal(exports.validPrivacyNoticeAcknowledgement(exports.serialisePrivacyNoticeAcknowledgement(now),now),true)
})
test('notice acknowledgement records no analytics or advertising permission',()=>{
 const record=JSON.parse(exports.serialisePrivacyNoticeAcknowledgement(now))
 assert.deepEqual(record,{version:1,seenAt:now})
 assert.doesNotMatch(JSON.stringify(record),/google|meta|analytics|accepted|consent|email|phone|query/)
})
