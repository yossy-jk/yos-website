import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')

const routes = [
  {
    path: 'src/app/furniture/page.tsx',
    id: 'furniture-decision-guide',
    title: 'Before you order office furniture',
    evidence: '/case-studies/cardiff-reception-makeover-office-furniture-newcastle',
    fourthLabel: 'Your next step',
  },
  {
    path: 'src/app/office-fitout/page.tsx',
    id: 'office-fitout-decision-guide',
    title: 'Before you appoint your fitout team',
    evidence: '/case-studies/dbt-boardroom-refresh',
    fourthLabel: 'Responsibilities',
  },
  {
    path: 'src/app/tenant-rep/page.tsx',
    id: 'tenant-rep-decision-guide',
    title: 'Before you commit to your next lease',
    evidence: '/case-studies/recovery-station-east-maitland-tenant-representation',
    fourthLabel: 'Responsibilities',
  },
  {
    path: 'src/app/cleaning/page.tsx',
    id: 'cleaning-decision-guide',
    title: 'Before you compare cleaning quotes',
    evidence: '/case-studies/ginger-grain-builders-clean-nelson-bay',
    fourthLabel: 'Your next step',
  },
]

test('service decision guide keeps server-rendered semantic structure', () => {
  const source = read('src/components/ServiceDecisionGuide.tsx')
  for (const required of [
    '<section aria-labelledby={id}',
    '<h2 id={id}',
    '<dl ',
    '<dt ',
    '<dd ',
    '<aside aria-label="Relevant completed project"',
    '<Link href={evidence.href}',
  ]) {
    assert.match(source, new RegExp(required.replace(/[.*+?^$\{\}()|[\]\\]/g, '\\$&')))
  }
  assert.doesNotMatch(source, /['"]use client['"]/)
})

for (const route of routes) {
  test(`${route.path} exposes approved scope and evidence to staging`, () => {
    const source = read(route.path)
    assert.match(source, /import ServiceDecisionGuide from '@\/components\/ServiceDecisionGuide'/)
    assert.ok(source.includes(`id="${route.id}"`), 'decision guide id changed')
    assert.ok(source.includes(`title="${route.title}"`), 'approved guide title changed')
    assert.ok(source.includes(`"href": "${route.evidence}"`), 'evidence link changed')
    for (const label of ['Scope', 'Where we work', 'How pricing works', route.fourthLabel]) {
      assert.ok(source.includes(`["${label}",`), `missing ${label} fact`)
    }
  })
}
