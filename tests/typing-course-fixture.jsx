import React,{useState} from 'react';
import {createRoot} from 'react-dom/client';
import TypingCourse from '../src/typing-course.jsx';
import '../src/style.css';
function Fixture(){const [locked,setLocked]=useState(false),[visible,setVisible]=useState(true);return <main className="app-shell"><div><button onClick={()=>setLocked(l=>!l)}>{locked?'Sblocca timer fixture':'Blocca timer fixture'}</button><button onClick={()=>setVisible(true)}>Apri fixture</button></div>{visible&&<TypingCourse storageKey="typing-fixture" locked={locked} onBack={()=>setVisible(false)}/>}</main>}
createRoot(document.getElementById('root')).render(<Fixture/>);
