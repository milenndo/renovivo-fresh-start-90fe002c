// Page views only, on the live domain only. No cookies. Everything after "?" and "#"
// is cut off before sending, because form answers travel in the address.
if (/(^|\.)renovivo\.bg$/.test(location.hostname)) {
 window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments) }
 window.va('beforeSend', event => ({ ...event, url: event.url.split(/[?#]/)[0] }))
 const script = document.createElement('script')
 script.defer = true
 script.src = '/_vercel/insights/script.js'
 document.head.append(script)
}
