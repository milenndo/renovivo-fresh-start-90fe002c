export function Studio(){
 const points=[
 ["Мебели","Има ли място да се мине?","Пейката е до стената и масата не пречи на прохода. Проверяваме го с изтеглени столове, преди да се поръча масата.",40,49],
 ["Осветление","Къде да е лампата?","Над средата на масата. Затова първо се решава мястото на масата, а после се оставя кабелът в тавана.",38.6,29],
 ["Инсталации","Какво има зад шкафовете?","Водата, каналът и контактите за уредите. Местата им се чертаят по кухнята, за да може кранът да се стига и след монтажа.",16,48]
 ] as const
 return <section className="studio"><div className="concept">
 <div className="pinphoto"><img src="/studio/56-0.webp" width="768" height="512" loading="lazy" alt="Дневна с кухненска линия и пейка до прозореца"/>
 {points.map(([label,,,x,y],i)=><button type="button" aria-label={label} key={label} data-pin={i} style={{left:x+"%",top:y+"%"}} aria-pressed={i===0}>{i+1}</button>)}<small>Концептуален проект</small></div>
 <div><h2>Три решения <em>в една дневна.</em></h2>
 <p>Изберете точка от снимката и вижте какво се решава още на чертежа.</p>
 <div className="decisions">{points.map(([label,title,text],i)=><details key={label} open={i===0} data-decision={i}><summary>{label}</summary><p><strong>{title}</strong> {text}</p></details>)}</div>
 <a className="more" href="/portfolio/apartment-56">Вижте целия апартамент ↗︎</a></div>
 </div></section>
}
export function Visit({full=false}){
 if(full)return <section className="walkpage">
 <div className="walkframe"><img src="/studio/model.webp" width="1250" height="840" alt="Общ модел на жилището с обозначени помещения"/><button className="button" data-loadwalk="">Отворете 3D модела ↗︎</button></div>
 <div className="walknote"><p>Изберете стая или включете „Обиколка“. В режим „Свободно“ плъзнете, за да се огледате, и докоснете пода, за да тръгнете натам. На компютър работят и стрелките.</p><a className="more" href="/services/interior-design">Интериорен проект ↗︎</a></div></section>
 return <section className="visittease"><div><h2>3D <em>разходка.</em></h2><p>Влезте през входната врата, вижте какво се открива първо и минете до кухнята. В модела личи дали коридорът е тесен и дали вратите се засичат.</p><a href="/razhodka" className="button">Започнете разходката ↗︎</a></div>
 <a href="/razhodka"><img width="1250" height="840" src="/studio/model.webp" loading="lazy" alt="Виртуална разходка в модел на апартамент с две спални"/><small>Концептуален проект</small></a></section>
}
export function Portal({full=false}){
 const tabs=[
 ["Начало","home","Как върви ремонтът?","Виждате напредъка по стаи. В примера пералното е готово, а в дневната остават стените."],
 ["Срокове","timeline","Какво предстои?","Графикът показва кои етапи са приети и кога започва следващият. Кухнята например идва след стените и пода."],
 ["Отчети","reports","Какво е проверено?","Отчетът за дневната показва, че мястото на лампата над масата е проверено, преди да се затвори таванът."]
 ]
 return <section className="portal"><div><h2>Какво виждате <em>в Metra.</em></h2>
 <p>Това са екрани от приложението с примерен ремонт на апартамент от 56 м². Сменете изгледа с бутоните.</p>
 <div className="tabs">{tabs.map(([t],i)=><button key={t} data-report={i} aria-pressed={!i}>{t}</button>)}</div>
 <div aria-live="polite">{tabs.map(([t,,q,a],i)=><div className="report" hidden={!!i} key={t}><h3>{q}</h3><p>{a}</p></div>)}</div>
 <a className="more" href={full?"/portfolio/apartment-56":"/metra"}>{full?"Вижте проекта на апартамента":"Как работи Metra"} ↗︎</a></div>
 <div className="screens">{tabs.map(([title,img],i)=><button className="screen" key={img} hidden={!!i} data-screen={i} aria-label={"Увеличете екрана · "+title}><img src={"/studio/"+img+".webp"} alt={"Клиентски портал на Metra · "+title} width="1647" height="1134" loading="lazy"/><span>⤢</span></button>)}
 <small>Екрани с примерни данни. Натиснете за увеличение.</small></div>
 <dialog id="portalZoom" data-lenis-prevent="" aria-label="Екран от Metra"><form method="dialog"><button aria-label="Затваряне">×</button></form><div><img alt=""/></div></dialog>
 </section>
}
