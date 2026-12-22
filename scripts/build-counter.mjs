// Run with Node 24 and the path to the design-system checkout with dependencies installed.
import { resolve, dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { writeFile } from 'node:fs/promises'
if (!process.argv[2]) throw Error('Usage: node scripts/build-counter.mjs <design-system>')
const system = resolve(process.argv[2])
const { build } = await import(pathToFileURL(resolve(system,'node_modules/vite/dist/node/index.js')))
const root = resolve(system,'apps/counter')
const entry = resolve(root,'main.tsx')
const result = await build({
  configFile:false, root, logLevel:'warn',
  plugins:[{
    name:'portfolio-counter', enforce:'pre',
    transform(source,id) {
      if (id.endsWith('/src/Icon.tsx')) return source.replace('?url&no-inline','?url&inline')
      // Adapt defaults in the portfolio build only. Keep the application checkout untouched.
      if (id === resolve(root,'App.tsx')) {
        const edits = [
          ["setText(value);setPanel(mode)", `setText(value);setPanel(mode)
            if(mode==='create'){
              const example=ideas.find(idea=>!items.some(item=>item.name===idea.name))
              if(example)preset(example)
              else {setText('Привычка '+(items.length+1));setGoal('10')}
            }`],
          ["show('add',String(resultStep(item)))", "show('add',String(item.repeats ? item.goal : resultStep(item)))"],
          ["[5,10,15,20,25,30].map(value", "(target.unit==='мл'?[100,150,200,250,300,500]:[5,10,15,20,25,30]).map(value"]
        ]
        for (const [from,to] of edits) {
          if (!source.includes(from)) throw Error('Review counter defaults: '+from)
          source=source.replace(from,to)
        }
        return source
      }
      if (id !== entry) return
      return `
        import {createRoot} from 'react-dom/client'
        import {App,counterView,localDay} from './App'
        const items=[
          {name:'Вода',goal:250,unit:'мл',emoji:'💧',repeats:8,mode:'sets',amount:250},
          {name:'Чтение',goal:30,unit:'мин',emoji:'📚',amount:15},
          {name:'Зарядка',mode:'check',emoji:'🏃',amount:1}
        ].map(({amount,...item},i)=>({...item,log:Array.from({length:84},(_,d)=>d).flatMap(d=>{
          if ((i===2 && !d) || (d>0 && (d+i*3)%11===0)) return []
          const date=new Date()
          date.setDate(date.getDate()-d)
          return Array.from({length:i===0?(d?8-(d%4===0 ? d%5 : 0):4):i===1 && d%3 ? 2 : 1},(_,n)=>({
            day:localDay(date),time:+date-n*60000,amount
          }))
        })}))
        const initial={items,index:0,introDone:true}
        createRoot(document.getElementById('root')!).render(counterView(<App initial={initial} persist={()=>{}}/>))
      `
    }
  }],
  define:{localStorage:'demoStorage'},
  build:{write:false,cssCodeSplit:false,assetsInlineLimit:Infinity,target:'es2022',
    rolldownOptions:{input:entry,output:{format:'iife'}}}
})
const js=result.output.find(item=>item.type==='chunk').code
const css=result.output.find(item=>item.fileName.endsWith('.css')).source
const html=`<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Счётчик</title><style>body{margin:0}${css}</style><div id="root"></div><script>const demoStorage={getItem:k=>demoStorage[k]??null,setItem:(k,v)=>demoStorage[k]=v,removeItem:k=>delete demoStorage[k]};${js.replace(/<\/script/gi,'<\\/script')}</script></html>`
await writeFile(resolve(dirname(fileURLToPath(import.meta.url)),'../public/counter-demo.html'),html)
