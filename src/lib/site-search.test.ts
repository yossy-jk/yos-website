import { test } from 'node:test'
import assert from 'node:assert/strict'
import { searchSite, safeSearchTerm, normaliseSearch, isSearchablePost } from './site-search.ts'
const items=[
 {title:'Office Fitout',description:'Client-side workplace project management',href:'/office-fitout',category:'Service'},
 {title:'Newcastle costs',description:'Budget planning',content:'Office fitout furniture approvals staging',href:'/blog/commercial-fitout-cost-newcastle-2026',category:'Article'},
 {title:'Recovery Station',description:'East Maitland clinical tenancy',content:'Rent free landlord works negotiated',href:'/case-studies/recovery-station-east-maitland-tenant-representation',category:'Case study'},
 {title:'Not-for-profit property support',description:'Newcastle Hunter pro bono tenant representation',href:'/not-for-profit-lease-support',category:'Page'},
 {title:'Commercial rental yield calculator',description:'Research property income',href:'/resources/rental-yield-calculator',category:'Tool'},
]
test('ranks title/service relevance before body-only matches, independent of word order',()=>{
 assert.equal(searchSite(items,'fit out office')[0].href,'/office-fitout')
 assert.equal(searchSite(items,'office fitout')[0].href,'/office-fitout')
 assert.equal(searchSite(items,'offcie fitout')[0].href,'/office-fitout') // adjacent transposition
 assert.equal(searchSite(items,'ofice fitout')[0].href,'/office-fitout')
 assert.equal(searchSite(items,'rental income')[0].href,'/resources/rental-yield-calculator')
})
test('finds body content and nonprofit synonyms without returning unrelated pages',()=>{
 assert.equal(searchSite(items,'landlord rent')[0].category,'Case study')
 assert.equal(searchSite(items,'NFP')[0].href,'/not-for-profit-lease-support')
 assert.equal(searchSite(items,'non profit')[0].href,'/not-for-profit-lease-support')
 assert.equal(searchSite(items,'zzzzzz').length,0)
 assert.equal(searchSite(items,'   ').length,3)
 assert.equal(normaliseSearch('FIT-OUT chairs'),'fitout chair')
})
test('analytics only preserves approved topics and never raw unknown words or contact patterns',()=>{
 assert.equal(safeSearchTerm('office chairs Newcastle'),'office chair newcastle')
 assert.equal(safeSearchTerm('Jane Smith lease'),'[unrecognised] [unrecognised] lease')
 for(const value of ['jane@example.com','0411 123 456','https://example.com/private','ABN 92687472386'])assert.equal(safeSearchTerm(value),'[private search]')
 assert(!safeSearchTerm('private-token-value').includes('private-token'))
 assert(safeSearchTerm('office '.repeat(100)).length<=100)
})

test('ignores empty and malformed live article records before generating search URLs',()=>{
 for(const record of [null,{}, {title: '', body: ''}, {slug: 'valid',title: ' ',body: 'Copy'}, {slug: '../private',title: 'Title',body: 'Copy'}, {slug: 'valid',title: 'Title'}])assert.equal(isSearchablePost(record),false)
 assert.equal(isSearchablePost({slug: 'valid-article',title: 'Title',body: 'Published copy'}),true)
})
