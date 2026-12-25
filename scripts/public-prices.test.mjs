import test from 'node:test'
import assert from 'node:assert/strict'
import {findPrices} from './public-prices.mjs'
test('amounts in every spelling are found',()=>{
 for(const s of ['около 380–620 €/м²','26 600 €','от 100 €/м²','500+ €/m²','5&nbsp;000&nbsp;&euro;','4,350 - 6,140 €','30 евро','20 лв.','€8-13/sqm','EUR 900','1 200 BGN','<span>€/m²</span>','"priceRange": "$$"','{"price":"10"}'])assert.equal(findPrices(s).length>0,true,s)
})
test('ordinary text and code are left alone',()=>{
 for(const s of ['апартамент от 70 м²','+359 89 371 29 19','резерв от 10–15%','диапазон в EUR по снимки','Ориентировъчен бюджет в EUR','30 × 1,10 = 33 м²',"' до '+number(high)+' €'",'18 европейски','2026 Europe','цената зависи от обхвата'])assert.deepEqual(findPrices(s),[],s)
})
