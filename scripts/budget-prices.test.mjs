import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'

const read=f=>readFileSync(new URL('../'+f,import.meta.url),'utf8')
// Owner's decision: one conditional sum, no from-to rates and no tax wording.
test('calculator and budget page show no price range, rate or tax note',()=>{
 const site=read('edition/site.tsx')
 const budget=site.slice(site.indexOf('function Budget()'),site.indexOf('\n}',site.indexOf('function Budget()')))
 const page=site.split('\n').find(l=>l.includes('page("budget"'))
 for(const part of [budget,page,read('public/edition/site.js')]){
  assert.ok(part)
  assert.doesNotMatch(part,/ДДС|€\/м²|\d\s?[–-]\s?\d[\d ]*\s?€/)
 }
 assert.match(budget,/Условен бюджет, не оферта/)
})
