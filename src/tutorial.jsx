import React,{useEffect,useRef,useState} from 'react';

const steps=[
 {title:'Benvenuto, campione!',motion:'greet',text:'Sono la tua guida CR7. Partiamo da Matematica e Italiano. Tocca un’isola per scegliere la tua missione!'},
 {title:'Conquista il tuo passaporto',motion:'cheer',text:'Ogni missione ha 10 domande. Con almeno 7 risposte giuste vinci una stella. La prima stella di ogni materia vale anche un timbro: si apre una nuova isola!'},
 {title:'Scegli la tua sfida',motion:'hint',text:'Facile, medio o difficile: decidi tu. Ogni risposta giusta vale punti. Punta a 300 punti e visita tutte le 7 isole per conquistare il trofeo!'},
 {title:'Impara dai tuoi errori',motion:'encourage',text:'Se hai un dubbio, chiedimi un aiuto! Se sbagli, guarda le soluzioni. I punti che hai guadagnato restano tuoi. Puoi riprovare con una nuova missione.'},
 {title:'Facciamo una prova!',motion:'greet',text:'Hai due palloni e ne ricevi un altro. Quanti palloni hai ora? Questa risposta è solo un allenamento, non vale punti o stelle.'}
];

export default function Tutorial({name='Ethan',paused,onClose}){
 const [step,setStep]=useState(0),[choice,setChoice]=useState(null),[level,setLevel]=useState('facile'),[demoIsland,setDemoIsland]=useState(null),[hint,setHint]=useState(false);
 const dialog=useRef(null),heading=useRef(null);
 const current=steps[step],last=step===steps.length-1;
 const multiplier={facile:1,medio:2,difficile:3}[level];
 useEffect(()=>{const el=dialog.current;if(!el.open)el.showModal();return()=>{if(el.open)el.close()};},[]);
 useEffect(()=>{heading.current?.focus({preventScroll:true});},[step]);
 return <dialog className="academy-tutorial" ref={dialog} aria-labelledby="tutorial-heading" onCancel={e=>{e.preventDefault();onClose();}}>
  <div className="tutorial-inner">
   <div className="tutorial-top"><span>🧭 ALLENAMENTO CON CR7 · {step+1}/{steps.length}</span><button type="button" className="tutorial-skip" onClick={onClose}>Salta tutorial</button></div>
   <div className="tutorial-track" aria-hidden="true">{steps.map((_,i)=><i key={i} className={i<=step?'filled':''}/>)}</div>
   <div className="tutorial-guide"><span className={'guide-stage tutorial-sprite motion-'+(last&&choice===3?'cheer':current.motion)+(paused?' paused':'')} role="img" aria-label="CR7 guida animata"><span className="guide-sprite"/></span><div className="tutorial-speech"><span>CR7 · GUIDA VIRTUALE</span><h2 id="tutorial-heading" ref={heading} tabIndex={-1}>{step===0?`Ciao, ${name}! `:''}{current.title}</h2><p>{current.text}</p></div></div>
   <div className="tutorial-example">
    {step===0&&<><p className="tutorial-example-label">Tocca una delle due isole per vedere come funziona.</p><div className="tutorial-map-demo">{[['matematica','Matematica'],['italiano','Italiano']].map(([id,label])=><button key={id} className={demoIsland===id?'chosen':''} aria-pressed={demoIsland===id} onClick={()=>setDemoIsland(id)}><img src={'/mission-'+id+'.webp'} alt=""/><b>{label}</b><span>{demoIsland===id?'✓ Scelta di prova':'➤ Esplora'}</span></button>)}</div>{demoIsland&&<p role="status">Ottima scelta! Nella mappa vera potrai iniziare da qui.</p>}</>}
    {step===1&&<><div className="tutorial-score-demo" aria-label="7 risposte corrette su 10">{Array.from({length:10},(_,i)=><span key={i} className={i<7?'right':'other'}>{i<7?'✓':'·'}</span>)}</div><div className="tutorial-reward-demo"><span>⭐ Stella</span><span>＋</span><span>🛂 Primo timbro</span><span>→</span><span>🏝️ Isola aperta</span></div><p>Le stelle puoi collezionarle ogni volta. Il timbro si conquista una volta per materia.</p></>}
    {step===2&&<><div className="tutorial-level-demo">{[['facile','Facile',1],['medio','Medio',2],['difficile','Difficile',3]].map(([id,label,num])=><button key={id} className={id===level?'chosen':''} aria-pressed={id===level} onClick={()=>setLevel(id)}><b>{label}</b><span>🪙 {num} pt</span></button>)}</div><p role="status">Con 7 risposte giuste a livello {level}: <strong>+{7*multiplier} punti</strong>!</p><div className="tutorial-goal-demo"><span>🪙 300 punti</span><span>🏝️ 7 isole visitate</span><span>🏆 Trofeo</span></div></>}
    {step===3&&<><button className="tutorial-help-demo" onClick={()=>setHint(v=>!v)}>💡 Prova il pulsante Aiuto</button>{hint&&<p role="status">Leggi con calma, pensa alla domanda e prova a escludere una risposta.</p>}<div className="tutorial-correction-demo"><span className="wrong">✗ 2 · Riprova</span><span className="right">✓ 3 · Soluzione</span></div><p>Rosso: risposta da ripassare. Verde: risposta corretta.</p></>}
    {last&&<><div className="tutorial-ball-demo" aria-hidden="true">⚽ ⚽ ＋ ⚽</div><div className="tutorial-answers">{[2,3,4].map(n=><button key={n} className={choice===n?(n===3?'right':'wrong'):''} aria-pressed={choice===n} onClick={()=>setChoice(n)}>{n}</button>)}</div><p role="status">{choice===null?'Conta tutti i palloni.':choice===3?'Goooool! Hai capito. Ora parte la vera avventura!':'Ci sei quasi: conta i due palloni e quello nuovo. Riprova!'}</p></>}
   </div>
   <div className="tutorial-nav"><button className="secondary-button" disabled={step===0} onClick={()=>setStep(n=>n-1)}>← Indietro</button>{last?<button className="primary-button" onClick={onClose} disabled={choice!==3}>Inizia l’avventura! →</button>:<button className="primary-button" onClick={()=>setStep(n=>n+1)}>Avanti →</button>}</div>
  </div>
 </dialog>
}
