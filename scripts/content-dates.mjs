import fs from 'node:fs'
import path from 'node:path'
import {execFileSync} from 'node:child_process'
import {createHash} from 'node:crypto'
import ts from 'typescript'
const target='src/lib/content-dates.generated.json',ledgerFile='scripts/content-date-ledger.json'
const ledger=fs.existsSync(ledgerFile)?JSON.parse(fs.readFileSync(ledgerFile,'utf8')):{},dates={}
function signature(source){
 const ast=ts.createSourceFile('page.tsx',source,ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX)
 const nodes=ast.statements.filter(n=>!ts.isImportDeclaration(n)&&!(ts.isFunctionDeclaration(n)&&n.name?.text==='generateMetadata')&&!(ts.isVariableStatement(n)&&n.declarationList.declarations.some(d=>d.name.getText(ast)==='metadata')))
 const printed=nodes.map(n=>ts.createPrinter({removeComments:true}).printNode(ts.EmitHint.Unspecified,n,ast)).join('')
 return createHash('sha256').update(printed.replace(/\s+/g,' ')).digest('hex')
}
function walk(dir){for(const entry of fs.readdirSync(dir,{withFileTypes:true})){const file=path.join(dir,entry.name);if(entry.isDirectory())walk(file);else if(entry.name==='page.tsx'&&!file.includes('[')){
 const route='/'+path.relative('src/app',dir).split(path.sep).join('/'),hash=signature(fs.readFileSync(file,'utf8'))
 if(ledger[route]?.hash===hash){dates[route]=ledger[route].date;continue}
 if(ledger[route])throw Error(`Content changed for ${route}: review its substantive-change date in scripts/content-date-ledger.json`)
 const date=execFileSync('git',['log','-1','--format=%cs','--',file],{encoding:'utf8'}).trim()
 if(date){ledger[route]={date,hash,provenance:'Existing page source Git date, not build time. Metadata and imports excluded from change signature.'};dates[route]=date}
}}}
walk('src/app');fs.writeFileSync(target,JSON.stringify(dates,null,2)+'\n');fs.writeFileSync(ledgerFile,JSON.stringify(ledger,null,2)+'\n')
