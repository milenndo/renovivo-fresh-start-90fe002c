// Returns production to the previous ready deployment. Runs only after
// smoke-production.mjs confirmed a critical regression for BAD_RELEASE.
const {VERCEL_TOKEN:token,VERCEL_PROJECT_ID:project,VERCEL_TEAM_ID:team,BAD_RELEASE:bad}=process.env
if(!token){console.error('VERCEL_TOKEN is not configured: roll back by hand in Vercel → Deployments → previous production deployment → Instant Rollback.');process.exit(1)}
if(!project||!team||!bad)throw Error('Missing project, team or release')
const api=async(route,init={})=>{const r=await fetch('https://api.vercel.com'+route,{...init,headers:{Authorization:'Bearer '+token},signal:AbortSignal.timeout(30000)});if(!r.ok)throw Error('Vercel HTTP '+r.status);return r.status===204?{}:r.json().catch(()=>({}))}
const live=await (await fetch('https://www.renovivo.bg/api/send-inquiry',{signal:AbortSignal.timeout(20000)})).json().catch(()=>({}))
if(live.release&&live.release!==bad.slice(0,12)){console.log('A different release is live already; nothing to roll back.');process.exit(0)}
const {deployments}=await api(`/v6/deployments?projectId=${project}&teamId=${team}&target=production&state=READY&limit=20`)
const index=deployments.findIndex(d=>d.meta?.githubCommitSha===bad),previous=index<0?undefined:deployments.slice(index+1).find(d=>d.meta?.githubCommitSha!==bad)
if(!previous)throw Error('No previous production deployment')
await api(`/v9/projects/${project}/rollback/${previous.uid}?teamId=${team}`,{method:'POST'})
console.log('Rollback requested to '+previous.uid+' ('+previous.meta?.githubCommitSha?.slice(0,7)+')')
