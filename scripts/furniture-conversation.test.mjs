import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'
import ts from 'typescript'

// Execute the real form handler with synthetic state and delivery responses.
// No browser network, provider call or real contact data is used.
function formFixture(sendEnquiry, props = {}) {
  const states = [], refs = [], tracked = [], audienceSuppressions = []
  let stateIndex = 0, refIndex = 0
  const exports = {}
  const jsx = (type, props) => ({ type, props })
  const source = readFileSync(new URL('../src/components/ContactForm.tsx', import.meta.url), 'utf8')
  const modules = {
    'react/jsx-runtime': { jsx, jsxs: jsx },
    react: {
      useState(initial) { const i = stateIndex++; if (!(i in states)) states[i] = initial; return [states[i], next => { states[i] = typeof next === 'function' ? next(states[i]) : next }] },
      useRef(initial) { const i = refIndex++; return refs[i] ??= { current: initial } },
      useEffect() {},
    },
    'next/link': { default: 'a' },
    './ContactForm.module.css': { default: {} },
    './FurnitureConversationBooking': { __esModule: true, default: 'furniture-discovery' },
    '@/lib/enquiry': { sendEnquiry },
    '@/lib/analytics': { trackConversion: (...args) => tracked.push(args) },
    '@/lib/audience-runtime': { markAcceptedFurnitureEnquiry: () => audienceSuppressions.push(true) },
  }
  vm.runInNewContext(ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true } }).outputText, {
    exports, require: name => { assert.ok(modules[name], name); return modules[name] },
    window: { requestAnimationFrame: fn => fn() }, document: { getElementById: () => ({ focus() {} }) },
  })
  function render() { stateIndex = refIndex = 0; return exports.default({ initialService: 'Furniture', fixedService: true, entryPage: '/furniture/newcastle-maitland', formName: 'furniture_conversation', ...props }) }
  const descendants = node => !node || typeof node !== 'object' ? [] : [node, ...[node.props?.children].flat(Infinity).flatMap(descendants)]
  let tree = render()
  for (const [name, value] of [['name', 'Synthetic tester'], ['email', 'synthetic@example.invalid'], ['message', 'Synthetic furniture brief']]) {
    descendants(tree).find(node => node.props?.name === name).props.onChange({ target: { value } }); tree = render()
  }
  let lastSubmit = tree.props.onSubmit
  return { submit: () => { lastSubmit = render().props.onSubmit ?? lastSubmit; return lastSubmit({ preventDefault() {} }) }, tracked, audienceSuppressions, render, chooseNeed: value => { descendants(render()).find(node => node.props?.name === 'projectNeed').props.onChange({ target: { value } }) } }
}

test('concurrent and repeated accepted submissions generate one furniture lead without contact details', async () => {
  let resolve, sends = 0
  const result = new Promise(done => { resolve = done })
  const f = formFixture(async () => { sends++; return result })
  const pending = f.submit(); await f.submit()
  assert.equal(sends, 1)
  resolve({ ok: true, preview: false, reference: 'synthetic-reference' }); await pending; await f.submit()
  assert.equal(sends, 1); assert.equal(f.tracked.length, 1); assert.equal(f.audienceSuppressions.length, 1)
  assert.equal(f.tracked[0][0], 'generate_lead')
  assert.equal(f.tracked[0][1].form_name, 'furniture_conversation')
  assert.equal(f.tracked[0][1].service, 'Furniture')
  assert.equal(f.tracked[0][1].entry_page, '/furniture/newcastle-maitland')
  assert.doesNotMatch(JSON.stringify(f.tracked), /Synthetic tester|example.invalid|Synthetic furniture brief|synthetic-reference/)
})

test('failed enquiry can retry and does not emit a lead before acceptance', async () => {
  let sends = 0
  const f = formFixture(async () => ({ ok: ++sends > 1 }))
  await f.submit(); assert.equal(f.tracked.length, 0); assert.equal(f.audienceSuppressions.length, 0)
  await f.submit(); assert.equal(sends, 2); assert.equal(f.tracked.length, 1)
})

test('preview acceptance never creates a production lead', async () => {
  const f = formFixture(async () => ({ ok: true, preview: true }))
  await f.submit(); assert.equal(f.tracked.length, 0); assert.equal(f.audienceSuppressions.length, 0)
})

test('enquiry attribution accepts the public campaign path and strips private query data', async () => {
  const exports = {}
  const src = readFileSync(new URL('../src/lib/enquiry-delivery.ts', import.meta.url), 'utf8')
  vm.runInNewContext(ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText, { exports, require: () => ({}) })
  assert.equal(exports.enquiryPage('/furniture/newcastle-maitland?email=synthetic@example.invalid#private'), '/furniture/newcastle-maitland')
  assert.equal(exports.enquiryPage('/tenant-rep/brief/private'), undefined)
})

test('calendar opening is intent only, with no lead or booking-completed event', () => {
  const tracked = [], exports = {}, bookingUrl = 'https://bookings.example.invalid/approved-calendar'
  class Element { constructor(href) { this.href = href } closest() { return this } }
  const modules = {
    'react/jsx-runtime': { jsx: (type, props) => ({ type, props }) },
    './DiscoveryBooking': { default: 'booking' },
    '@/lib/constants': { DISCOVERY_BOOKING_URL: bookingUrl },
    '@/lib/analytics': { trackConversion: (...args) => tracked.push(args) },
  }
  const src = readFileSync(new URL('../src/components/FurnitureConversationBooking.tsx', import.meta.url), 'utf8')
  vm.runInNewContext(ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX } }).outputText, { exports, Element, require: name => modules[name] })
  const view = exports.default()
  view.props.onClick({ target: new Element('https://other.example.invalid/') }); assert.equal(tracked.length, 0)
  view.props.onClick({ target: new Element(bookingUrl) }); assert.equal(tracked.length, 1)
  assert.equal(tracked[0][0], 'booking_open')
  assert.doesNotMatch(JSON.stringify(tracked), /generate_lead|booking_complete|meeting_held/)
})


test('optional furniture qualification reaches the enquiry without entering analytics', async () => {
  let payload
  const f = formFixture(async data => { payload = data; return { ok: true } }, { furnitureProjectQualification: true })
  f.chooseNeed('Space planning and layout')
  await f.submit()
  assert.equal(payload.message, 'Furniture project help: Space planning and layout\n\nSynthetic furniture brief')
  assert.equal(f.tracked.length, 1)
  assert.doesNotMatch(JSON.stringify(f.tracked), /Space planning and layout|Synthetic furniture brief/)
})


test('project stage reaches the enquiry but never conversion analytics', async () => {
  let payload
  const f = formFixture(async data => { payload = data; return { ok: true } }, { furnitureProjectQualification: true, projectStage: 'Refurbishing existing space' })
  await f.submit()
  assert.match(payload.message, /Furniture project stage: Refurbishing existing space/)
  assert.doesNotMatch(JSON.stringify(f.tracked), /Refurbishing existing space/)
})


test('accepted furniture enquiries offer discovery booking without emitting another lead', async () => {
  const descendants = node => !node || typeof node !== 'object' ? [] : [node, ...[node.props?.children].flat(Infinity).flatMap(descendants)]
  const f = formFixture(async () => ({ ok: true, reference: 'synthetic-reference' }))
  assert.equal(descendants(f.render()).filter(node => node.type === 'furniture-discovery').length, 0)
  await f.submit()
  const booking = descendants(f.render()).find(node => node.type === 'furniture-discovery')
  assert.equal(booking.props.entryPage, '/furniture/newcastle-maitland')
  assert.equal(f.tracked.length, 1)
  assert.equal(f.tracked[0][0], 'generate_lead')

  const other = formFixture(async () => ({ ok: true }), { formName: 'contact_enquiry' })
  await other.submit()
  assert.equal(descendants(other.render()).filter(node => node.type === 'furniture-discovery').length, 0)
})
