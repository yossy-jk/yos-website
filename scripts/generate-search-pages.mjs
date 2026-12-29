import fs from 'node:fs'
import path from 'node:path'
import ts from 'typescript'
const root=process.cwd(), sitemap=fs.readFileSync('src/app/sitemap.ts','utf8')
const paths=[...sitemap.matchAll(/\$\{BASE\}(\/[^`$]*)`/g)].map(m=>m[1])
for(const m of sitemap.matchAll(/['"]((?:\/tenant-rep|\/tools|\/lease|\/refer|\/insights)[^'"]*)['"]/g))paths.push(m[1])
paths.push('/')
const entries=[]
for(const href of [...new Set(paths)].sort()){
 const file=path.join(root,'src/app',href,'page.tsx');if(!fs.existsSync(file))continue
 const fullSource=fs.readFileSync(file,'utf8')
 // Read static metadata only. A dynamic page may noindex invalid pagination,
 // which must not remove its valid root URL from the search directory.
 const ast=ts.createSourceFile(file,fullSource,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX)
 const declaration=ast.statements.filter(ts.isVariableStatement).flatMap(node=>[...node.declarationList.declarations]).find(node=>node.name.getText(ast)==='baseMetadata')
 const source=declaration?.initializer?.getText(ast)||(fullSource.includes('export const metadata')?fullSource.slice(fullSource.indexOf('export const metadata')):fullSource)
 if(/index:\s*false/.test(source))continue
 const literal=key=>source.match(new RegExp(`\\b${key}:\\s*(['\x22\\\x60])([^\\n]*?)\\1`))?.[2]
 const title=literal('title')?.split(/\s*\|\s*/)[0]||href.split('/').filter(Boolean).at(-1)?.replaceAll('-',' ')||'Your Office Space'
 entries.push({href,title,description:literal('description')||`Explore ${title.toLowerCase()} with Your Office Space.`,category:href.includes('/resources/')||href.startsWith('/tools/')?'Tool':href.startsWith('/catalogues/')?'Catalogue':'Page'})
}
fs.writeFileSync('src/lib/search-pages.generated.json',JSON.stringify(entries,null,2)+'\n')
console.log(`Generated ${entries.length} public search pages`)
