import test from 'node:test'
import assert from 'node:assert/strict'
import api from '../api/estimate.js'
import {toQuery} from '../edition/calculator-options.js'
import {readContext,makeNotes} from '../edition/client-scenarios.js'
for(const condition of ['old','shell','partial','unusual','unknown']){
 for(const standard of ['basic','medium','signature','unknown']){
  test('Scope to inquiry '+condition+' '+standard,async()=>{
   const body={standard,condition,area:90,rooms:3,baths:2,extras:['cabinets','heating']}
   const ctx=readContext('?'+toQuery(body))
   assert.equal(ctx.goal,({basic:'finish',medium:'turnkey',signature:'design-build',unknown:''})[standard])
   const notes=makeNotes({goal:ctx.goal,area:90},ctx)
   assert.ok(notes.includes('Обхват: ')&&notes.includes('Подово отопление'))
   if(standard==='medium')return
   let view
   await api({method:'POST',headers:{'content-type':'application/json'},body},{setHeader(){},status(code){assert.equal(code,200);return this},json(x){view=x}})
   assert.equal(view.range,null)
   if(standard==='basic'){
    assert.match(view.included.join(),/шпакловане/)
    assert.doesNotMatch(view.included.join(),/трасета|електро|ВиК|отопление|подмяна|демонтаж/i)
    assert.doesNotMatch(notes,/Цялостен ремонт/)
   }
   if(standard==='signature'){
    assert.match(view.included.join(),/концепция/)
    assert.match(view.excluded.join(),/доставка на мебели/)
   }
  })
 }
}
