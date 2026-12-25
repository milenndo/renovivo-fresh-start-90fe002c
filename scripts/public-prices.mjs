// Owner's decision of 25 December 2026: no prices anywhere on the public site.
// A client receives a price only after sending an enquiry.
const amount=/\d[\d\s.,]*(?:\s?[–-]\s?\d[\d\s.,]*)?\+?\s?(?:€|EUR(?![a-z])|евро(?![а-я])|лв(?![а-я])|лева(?![а-я])|BGN(?![a-z]))|(?:€|EUR|BGN)\s?\d|€\s?\/\s?(?:м|m|кв|sq)|"priceRange"|"price"\s*:/gi
const entities={'&nbsp;':' ','&euro;':'€','&#8364;':'€','&#x20ac;':'€'}

/** Every amount in a public file, with a little context for the error message. */
export function findPrices(text){
  const plain=text.replace(/&(?:nbsp|euro|#8364|#x20ac);/gi,x=>entities[x.toLowerCase()])
  return [...plain.matchAll(amount)].map(m=>plain.slice(Math.max(0,m.index-40),m.index+m[0].length+10).replace(/\s+/g,' ').trim())
}
