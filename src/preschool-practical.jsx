import React,{useState} from 'react';
import Listen from './preschool-audio.jsx';
export const PRACTICAL=[
 {id:'table',title:'Prepara il tavolo',icon:'🍽️',text:'Metti un piattino, un bicchiere e un tovagliolo per ogni persona. Guarda se manca qualcosa.'},
 {id:'socks',title:'Abbina le calze',icon:'🧦',text:'Prendi alcune calze pulite. Cerca due calze uguali e mettile insieme. Ripeti finché hai trovato tutte le coppie.'},
 {id:'sorting',title:'Metti in ordine',icon:'🧸',text:'Scegli alcuni giocattoli grandi. Metti insieme quelli dello stesso colore. Poi rimettili al loro posto.'},
 {id:'plants',title:'Cura una pianta',icon:'🪴',text:'Con un grande, controlla la terra di una pianta. Se è asciutta, versa piano un poco di acqua. Asciuga eventuali gocce.'},
 {id:'sizes',title:'Dal piccolo al grande',icon:'📏',text:'Prendi tre contenitori di plastica di diverse grandezze. Mettili dal più piccolo al più grande. Poi prova a inserirli uno dentro l’altro.'},
 {id:'story',title:'Racconta con le figure',icon:'📚',text:'Scegli un libro con un grande. Guarda tre figure, poi racconta con parole tue che cosa succede. Ascolta anche il racconto del tuo fratello.'}
];
const EXAMPLES={colors:['🟡','🔵','🟡','🔴'],shapes:['🔺','🔵','🔺','🟩'],numbers:['••','🍎','🍎🍎','🍎🍎🍎'],pairs:['🐟','🐢','🐟','🐬'],patterns:['🐚 🐟 🐚 🐟 ?','🐢','🐚','🐟']};
export function WorkedExample({activity}){
 const [shown,setShown]=useState(false),ex=EXAMPLES[activity];if(!ex)return null;
 return <div className="junior-example"><button className="back-link" aria-expanded={shown} onClick={()=>setShown(s=>!s)}>👀 {shown?'Chiudi l’esempio':'Guarda un esempio'}</button>{shown&&<div className="example-box"><p>Questo è solo un esempio.</p><div className="example-target">{ex[0]}</div><div className="example-choices">{ex.slice(1).map((x,i)=><span key={i} className={i===1?'example-correct':''}>{x}{i===1?' ✓':''}</span>)}</div><p>La figura con il visto è quella giusta.</p></div>}</div>
}
export default function Practical({locked}){
 const [task,setTask]=useState(null);
 return <section className="practical-section" aria-label="Avventure fuori dallo schermo"><div className="practical-copy"><span aria-hidden="true">🤲</span><div><h2>Con le tue mani</h2><p>Scegli una piccola avventura vera, poi posa il tablet. Nessun punto, nessuna gara.</p></div></div><div className="practical-grid">{PRACTICAL.map(a=><button key={a.id} data-practical={a.id} onClick={()=>setTask(a.id)} aria-pressed={task===a.id} disabled={locked}><span aria-hidden="true">{a.icon}</span>{a.title}</button>)}</div>{task&&<div className="practical-detail"><h3>{PRACTICAL.find(a=>a.id===task).title}</h3><Listen key={task} src={'/junior-audio/practical-'+task+'.mp3'} label="Ascolta la missione" fallback={PRACTICAL.find(a=>a.id===task).text} disabled={locked}/><p>{PRACTICAL.find(a=>a.id===task).text}</p><button className="back-link" onClick={()=>setTask(null)}>✓ Ho capito, vado a provare!</button></div>}</section>
}
