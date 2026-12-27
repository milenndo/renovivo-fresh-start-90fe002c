import {scenarios} from './client-scenarios.js'
export function ClientScenarios(){
 return <section className="wrap rv-scenarios" id="your-home">
  <div className="rv-scenarios-intro"><div><h2>Примерни <em>случаи.</em></h2></div><p>Четири чести случая. Изберете един и формата ще се попълни с него. Можете да промените всичко.</p></div>
  <div className="rv-scenario-grid">{scenarios.map((s,i)=><article key={s.id}>
   <div className="rv-scenario-top"><span>{s.range}</span><div className="rv-swatch" role="img" aria-label="Примерна цветова палитра">{s.palette.map(color=><i key={color} style={{background:color}}/>)}</div></div>
   <h3>{s.title}</h3><p>{s.detail}</p><ul>{s.priorities.map(p=><li key={p}>{p}</li>)}</ul>
   <div className="rv-scenario-links"><a className="button" href={'/konsultacia?scenario='+s.id+'#forma'}>Опишете вашето</a><a className="more" href={'/budget?area='+s.area+'&work='+(s.type==='new'?'new':'full')+'&level=1#estimator'}>Какво включва ремонтът</a><a href={s.service}>Страница на услугата ↗</a></div>
  </article>)}</div>
 </section>
}
