import fs from 'node:fs'
const pages=JSON.parse(fs.readFileSync('src/lib/agent-pages.generated.json','utf8'))
const groups={
 'Find It':['/tenant-rep','/buyers-agency'],
 'Fit It Out':['/office-fitout','/commercial-construction','/free-space-plan'],
 'Furnish It':['/furniture','/designer-furniture'],
 'Flourish It':['/cleaning','/flourish'],
 'Tools':['/resources/fitout-estimator','/resources/rental-yield-calculator','/resources/commercial-rent-calculator'],
 'Case studies':Object.keys(pages).filter(p=>p.startsWith('/case-studies/')),
 'Best guides':['/blog/office-fitout-newcastle-planning-checklist','/blog/commercial-fitout-cost-newcastle-2026','/blog/office-furniture-newcastle','/blog/commercial-cleaning-newcastle-what-to-expect'],
 'About and contact':['/about','/about/how-we-work','/contact','/privacy','/terms'],
}
let text='# Your Office Space\n\n> Your Office Space is an outsourced property team. We partner with businesses to take the strain out of growing.\n\n'
for(const [group,paths] of Object.entries(groups)){
 text+=`## ${group}\n\n`
 for(const p of paths){const page=pages[p];if(!page)continue;text+=`- [${page.title.split(' | ')[0]}](https://www.yourofficespace.au${page.markdown}): ${page.summary||page.title.split(' | ')[0]}.\n`}
 text+='\n'
}
text+='## Your Office Furniture\n\n- [Your Office Furniture](https://www.yourofficefurniture.com.au/): Online furniture store.\n'
fs.writeFileSync('public/llms.txt',text)
