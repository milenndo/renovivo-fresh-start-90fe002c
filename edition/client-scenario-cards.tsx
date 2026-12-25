import {scenarios} from './client-scenarios.js'
export function ClientScenarios(){
 return <section className="wrap rv-scenarios" id="your-home">
  <div className="rv-scenarios-intro"><div><div className="tag">Според вашето жилище</div><h2>Какво искате <em>да завършите?</em></h2></div><p>Четири примерни задания за апартаменти в България. Изберете ситуация, близка до вашата. Площите са ориентировъчни и могат да се променят.</p></div>
  <div className="rv-scenario-grid">{scenarios.map((s,i)=><article key={s.id}>
   <div className="rv-scenario-top"><span>0{i+1} / {s.range}</span><div className="rv-swatch" role="img" aria-label="Примерна цветова палитра">{s.palette.map(color=><i key={color} style={{background:color}}/>)}</div></div>
   <h3>{s.title}</h3><p>{s.detail}</p><ul>{s.priorities.map(p=><li key={p}>{p}</li>)}</ul>
   <div className="rv-scenario-links"><a className="button" href={'/konsultacia?scenario='+s.id+'#forma'}>Обсъдете вашия имот</a><a className="more" href={'/budget?area='+s.area+'&work='+(s.type==='new'?'new':'full')+'&level=1#estimator'}>Бюджет за {s.area} м²</a><a href={s.service}>Какво включва услугата ↗</a></div>
  </article>)}</div>
 </section>
}
