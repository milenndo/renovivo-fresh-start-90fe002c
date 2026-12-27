// Funnel events, kept in the page. They are not sent anywhere: page views are
// counted separately and without cookies in public/edition/count.js. Only these fixed
// names and values are accepted, so no name, phone or address can slip in.
const events={calculator_start:[],calculator_complete:['condition','standard','result'],consultation_start:['form'],lead_submit_success:['form']}
export function track(event,details={}){
 if(!events[event])return
 const clean=Object.fromEntries(events[event].filter(k=>/^[a-z_]{1,24}$/.test(details[k]||'')).map(k=>[k,details[k]]))
 ;(window.dataLayer=window.dataLayer||[]).push({event,...clean})
}
