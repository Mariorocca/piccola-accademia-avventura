import React,{useEffect,useId,useRef,useState} from 'react';
import Listen from './preschool-audio.jsx';
import {privatePortrait} from './portrait.js';
import './junior-guide.css';
const HELP={
 colors:'Guarda il colore grande. Cerca quello uguale.',
 shapes:'Guarda i contorni della forma grande.',
 numbers:'Conta i pallini, poi conta gli oggetti.',
 pairs:'Guarda la figura grande e cerca la sua gemella.',
 patterns:'Guarda come si ripete la fila. Quale manca?',
 memory:'Gira due carte e ricorda dove sono. Cerca due figure uguali.',
 stories:'Riascolta la fiaba o la domanda. Poi scegli una figura.',
 home:'Scegli l’isola che vuoi esplorare!',album:'Guarda le foto insieme ai nonni!',done:'Bravissimo! Scegli un altro gioco quando vuoi.'
};
export const guideName=id=>id==='ryan'?'Taz':'Sam';
function Taz({pose='idle'}){
 const hint=pose==='hint',spin=pose==='spin';
 return <svg className={'junior-character taz-character '+(spin?'taz-spinning':'')} viewBox="0 0 220 240" aria-hidden="true">
  <defs><linearGradient id="tazfur" x2=".85" y2="1"><stop stopColor="#ad713c"/><stop offset="1" stopColor="#6d401f"/></linearGradient><linearGradient id="tazbelly" x2=".2" y2="1"><stop stopColor="#ffe1aa"/><stop offset="1" stopColor="#dba96d"/></linearGradient></defs>
  <ellipse cx="110" cy="222" rx="75" ry="9" fill="#193b4425"/>
  {spin&&<g className="taz-tornado"><path d="M35 121Q110 93 183 129L165 155Q118 176 59 156Z" fill="#aa6e3a" stroke="#6b4527" strokeWidth="3"/><path d="M45 145Q121 125 176 159L153 190Q114 209 69 183Z" fill="#946035" stroke="#684025" strokeWidth="3"/><path d="M77 187Q123 174 149 192L110 222Z" fill="#704623"/><g className="taz-swirl" fill="none" strokeLinecap="round" strokeWidth="7"><path d="M15 137Q111 171 202 135" stroke="#f3cc87"/><path d="M28 172Q122 205 187 165" stroke="#d9a36a"/><path d="M67 199Q111 219 158 195" stroke="#f4ce8c"/></g></g>}
  <g className={spin?'taz-whirl-body':''} transform={spin?'translate(0 -14)':''}>
  {!spin&&<><path d="M77 170Q68 185 45 195L30 206Q20 219 49 219L85 213Q100 197 102 178M142 170Q150 187 174 195L190 206Q200 219 170 219L135 213Q119 196 118 178" fill="url(#tazfur)" stroke="#4d2f1e" strokeWidth="4" strokeLinejoin="round"/>
  <path d="M70 112Q39 143 55 177Q73 197 110 199Q153 197 169 173Q178 142 148 112Z" fill="url(#tazfur)" stroke="#4d2f1e" strokeWidth="4"/><ellipse cx="110" cy="161" rx="39" ry="32" fill="url(#tazbelly)" transform="rotate(-4 110 161)"/>
  <g className={hint?'taz-point':''}><path d={hint?'M66 122Q43 122 28 139L10 161Q7 173 19 173L39 159L31 177Q36 184 45 175L79 138':'M68 124Q47 116 32 139L23 168Q24 184 39 180L45 156L74 144'} fill="url(#tazfur)" stroke="#4d2f1e" strokeWidth="4" strokeLinejoin="round"/><path d="M24 173L34 170M28 178L39 175" stroke="#4d2f1e" strokeWidth="2" strokeLinecap="round"/></g>
  <path d="M151 124Q180 116 190 142L197 165Q198 182 184 181L175 156L148 145" fill="url(#tazfur)" stroke="#4d2f1e" strokeWidth="4" strokeLinejoin="round"/>
  </>}
  <path d="M46 60L27 37L49 42L45 23L68 37L81 16L90 40L110 14L124 35L140 10L146 35L172 25L166 49L190 43L176 66L187 88L174 105L183 119L158 129L155 145L131 139L108 151L91 140L67 145L63 129L37 120L48 101L35 87Z" fill="url(#tazfur)" stroke="#4b2c1a" strokeWidth="4.5" strokeLinejoin="round"/>
  <path d="M58 69Q40 52 37 69Q34 86 54 91M162 69Q183 52 186 71Q188 87 168 91" fill="#e8b57c" stroke="#704321" strokeWidth="4"/>
  <ellipse cx="87" cy="76" rx="20" ry="27" fill="#fffdf4" stroke="#563726" strokeWidth="2" transform="rotate(-8 87 76)"/><ellipse cx="132" cy="76" rx="20" ry="27" fill="#fffdf4" stroke="#563726" strokeWidth="2" transform="rotate(8 132 76)"/>
  <ellipse cx="93" cy="79" rx="7" ry="11" fill="#211d1c"/><ellipse cx="126" cy="79" rx="7" ry="11" fill="#211d1c"/><circle cx="96" cy="75" r="3" fill="white"/><circle cx="129" cy="75" r="3" fill="white"/>
  <path d="M68 52Q87 44 102 57M117 57Q136 44 152 52" fill="none" stroke="#4d2f1e" strokeWidth="6" strokeLinecap="round"/>
  <path d="M53 102Q61 84 86 94Q109 101 132 93Q159 84 171 103Q162 132 136 143Q109 153 83 141Q59 132 53 102Z" fill="url(#tazbelly)" stroke="#664022" strokeWidth="3"/>
  <ellipse cx="111" cy="96" rx="24" ry="15" fill="#211b18"/><ellipse cx="104" cy="91" rx="9" ry="4" fill="#766655"/>
  <path d="M67 109Q110 130 154 108Q145 141 111 143Q77 141 67 109Z" fill="#4d211c" stroke="#4d2f1e" strokeWidth="2"/>
  <path d="M74 112Q111 126 147 112L140 124Q110 134 81 123Z" fill="#fff8dc"/><ellipse cx="112" cy="137" rx="17" ry="5" fill="#df7f70"/>
  <path d="M63 111L52 108M157 111L168 108" stroke="#654022" strokeWidth="2" strokeLinecap="round"/>
  </g>
  {spin&&<g className="taz-speed" fill="none" strokeLinecap="round"><path d="M22 100Q7 114 20 124M198 98Q215 114 201 125" stroke="#f8d79b" strokeWidth="6"/><path d="M9 147Q15 165 30 169M209 149Q206 165 189 171" stroke="#7c5732" strokeWidth="4"/></g>}
 </svg>
}
function Sam({pose='idle'}){
 const hint=pose==='hint',spray=pose==='spray',ok=pose==='ok';
 return <svg className={'junior-character sam-character '+(spray?'sam-action':ok?'sam-ok':'')} viewBox="0 0 220 260" aria-hidden="true">
  <defs><linearGradient id="samhelmet" x2=".8" y2="1"><stop stopColor="#ffe66c"/><stop offset="1" stopColor="#e0aa20"/></linearGradient><linearGradient id="samcoat" x2=".9" y2="1"><stop stopColor="#426b98"/><stop offset="1" stopColor="#1d3c60"/></linearGradient><linearGradient id="samface" x2=".9" y2="1"><stop stopColor="#ffd0a5"/><stop offset="1" stopColor="#e8a16e"/></linearGradient></defs>
  <ellipse cx="111" cy="247" rx="63" ry="8" fill="#173d4826"/>
  <path d="M78 176L72 226L99 228L111 187L123 228L150 226L144 176Z" fill="#e9b62c" stroke="#a57624" strokeWidth="3"/><path d="M74 212H103M119 212H147" stroke="#eff4d3" strokeWidth="7"/><path d="M73 222L62 235Q60 246 80 247H102L102 223M150 222L164 235Q165 246 143 247H121V223" fill="#3d4146" stroke="#26323a" strokeWidth="3" strokeLinejoin="round"/>
  <path d="M70 99Q110 87 150 99L159 180Q115 190 62 180Z" fill="url(#samcoat)" stroke="#243c55" strokeWidth="3.5" strokeLinejoin="round"/>
  <path d="M111 103V180" stroke="#142e4c" strokeWidth="4"/><path d="M69 150Q111 156 153 150L155 162Q112 169 66 162Z" fill="#e8e7a6" stroke="#afb77e" strokeWidth="1"/><path d="M78 122H96V136H78Z" fill="#527ea4" stroke="#244260" strokeWidth="2"/><path d="M129 122l7-5 7 5-2 9-5 4-5-4z" fill="#f3d266" stroke="#a88025" strokeWidth="1.5"/>
  <path d={hint?'M74 104Q53 99 41 116L23 139Q15 149 27 157L42 147L64 134':spray?'M74 105Q55 107 56 128L70 154L105 157L107 143L83 137L86 114':'M74 105Q51 99 48 123L43 162Q45 175 58 171L68 147L86 122'} fill="url(#samcoat)" stroke="#243c55" strokeWidth="3" strokeLinejoin="round"/>
  <path d={hint?'M25 136L15 144Q8 151 14 158L26 157L35 150Z':spray?'M97 142Q112 137 116 147L113 157L104 160L97 153Z':'M44 159L59 160L60 174Q56 184 46 179L41 170Z'} fill="url(#samface)" stroke="#ad704b" strokeWidth="2"/>
  {ok?<g className="sam-ok-arm"><path d="M146 105Q163 99 173 109L182 126L168 141L149 130Z" fill="url(#samcoat)" stroke="#243c55" strokeWidth="3"/><path d="M172 123L169 99Q169 91 176 92L181 105L181 88Q185 81 190 88L192 104L196 87Q200 81 204 90L201 108Q207 100 211 105Q214 109 207 117L196 134Q184 143 174 134Z" fill="url(#samface)" stroke="#ad704b" strokeWidth="2.5"/><circle cx="177" cy="113" r="7" fill="none" stroke="#ad704b" strokeWidth="3"/><circle cx="177" cy="113" r="3.8" fill="#e8f4eb"/></g>:
   spray?<><path d="M145 104Q167 102 169 122L160 142L131 144L127 130L148 125Z" fill="url(#samcoat)" stroke="#243c55" strokeWidth="3"/><path d="M130 128L117 131Q111 140 122 145L135 142Z" fill="url(#samface)" stroke="#ad704b" strokeWidth="2"/></>:
   <><path d="M148 104Q169 100 173 125L178 162Q176 177 164 171L153 147L137 123Z" fill="url(#samcoat)" stroke="#243c55" strokeWidth="3"/><path d="M163 160L177 160L180 173Q177 182 166 178L160 168Z" fill="url(#samface)" stroke="#ad704b" strokeWidth="2"/></>}
  <path d="M96 87L96 109Q110 121 125 109V87Z" fill="url(#samface)" stroke="#b87b52" strokeWidth="2"/>
  <path d="M75 52Q75 22 109 20Q145 21 146 51L142 78Q138 98 111 101Q84 98 77 77Z" fill="url(#samface)" stroke="#ad704b" strokeWidth="2.5"/>
  <ellipse cx="76" cy="70" rx="6" ry="10" fill="#edaf83"/><ellipse cx="145" cy="70" rx="6" ry="10" fill="#edaf83"/><path d="M77 53Q91 38 108 40Q131 42 145 52L143 31L83 28Z" fill="#ad623b"/>
  <ellipse cx="96" cy="63" rx="8" ry="11" fill="#fffefa"/><ellipse cx="126" cy="63" rx="8" ry="11" fill="#fffefa"/><ellipse cx="98" cy="65" rx="4" ry="6" fill="#424c46"/><ellipse cx="124" cy="65" rx="4" ry="6" fill="#424c46"/><path d="M87 51Q96 46 104 51M118 51Q128 46 136 51" fill="none" stroke="#a96339" strokeWidth="3" strokeLinecap="round"/><path d="M110 68Q105 77 112 78" fill="none" stroke="#bd7c56" strokeWidth="2"/><path d="M96 83Q111 94 128 82Q116 101 102 91Z" fill="#964e40"/><path d="M99 85Q112 91 125 85" stroke="white" strokeWidth="3" strokeLinecap="round"/>
  <path d="M65 42Q65 8 109 7Q153 8 155 42L167 45L163 54H57L53 46Z" fill="url(#samhelmet)" stroke="#ae7b1a" strokeWidth="3.5" strokeLinejoin="round"/><path d="M78 35Q80 15 105 13" fill="none" stroke="#fff399" strokeWidth="5" strokeLinecap="round"/><path d="M110 14L123 23V36L111 41L99 36V23Z" fill="#f8f1bd" stroke="#b78c2f" strokeWidth="2"/><path d="M109 29l3-5 3 5-2 4h-4z" fill="#da533d"/>
  {spray&&<g className="sam-extinguisher" transform="translate(0 2)"><rect x="111" y="147" width="30" height="50" rx="11" fill="#da4136" stroke="#8a3028" strokeWidth="3"/><path d="M120 148v-10h15v9M122 137h16" fill="none" stroke="#303b43" strokeWidth="4" strokeLinecap="round"/><rect x="117" y="166" width="18" height="15" rx="3" fill="#fff1d3"/><path d="M135 140Q160 133 165 151L187 149" fill="none" stroke="#28353e" strokeWidth="5" strokeLinecap="round"/><path d="M186 145L204 146V154L186 154Z" fill="#344652" stroke="#182b35" strokeWidth="2"/></g>}
 </svg>
}
function ReferenceAvatar({id,pose='idle'}){
 const [image,setImage]=useState(null),isTaz=id==='ryan',clipId=useId().replace(/:/g,'');
 useEffect(()=>{let stopped=false,url;setImage(null);privatePortrait(isTaz?'taz':'sam').then(value=>{url=value;if(value&&!stopped)setImage(value);else if(value)URL.revokeObjectURL(value)});return()=>{stopped=true;if(url)URL.revokeObjectURL(url)}},[isTaz]);
 if(!image)return isTaz?<Taz pose={pose}/>:<Sam pose={pose}/>;
 // The owner's reference is displayed in its original image form. A viewBox
 // frames the character rather than the page background or surrounding marks.
 return <svg className={'junior-character junior-reference-character '+(isTaz?'taz-character':'sam-character')} viewBox={isTaz?'126 54 710 916':'42 23 245 477'} aria-hidden="true"><defs><clipPath id={clipId}><rect x={isTaz?126:42} y={isTaz?54:23} width={isTaz?710:245} height={isTaz?916:477}/></clipPath></defs><image href={image} width={isTaz?977:484} height={isTaz?1200:500} preserveAspectRatio="none" clipPath={'url(#'+clipId+')'}/></svg>;
}
export function JuniorCharacter({id,pose='idle'}){
 if(pose==='idle'||pose==='hint')return <ReferenceAvatar id={id} pose={pose}/>;
 return id==='ryan'?<Taz pose={pose}/>:<Sam pose={pose}/>;
}
export function JuniorGuide({profile,activity='home',locked=false,src,fallback,onHelp}){
 const [active,setActive]=useState(false),timer=useRef(null),audioBox=useRef(null),name=guideName(profile.id);
 useEffect(()=>()=>clearTimeout(timer.current),[]);
 useEffect(()=>{if(locked){clearTimeout(timer.current);setActive(false)}},[locked]);
 function show(){if(locked)return;clearTimeout(timer.current);setActive(true);onHelp?.();timer.current=setTimeout(()=>setActive(false),2800);}
 function help(){if(locked)return;show();const button=audioBox.current?.querySelector('button');if(button&&!button.disabled)button.click();}
 return <>
  {src&&<div className="junior-instruction-audio" ref={audioBox}><Listen src={src} fallback={fallback||HELP[activity]} disabled={locked} onStart={show}/></div>}
  <aside className={'junior-helper '+(active?'helping':'')} data-guide={profile.id} aria-label={'Aiutante '+name}>
   {active&&<div className="junior-guide-hint" role="status">💡 {HELP[activity]}</div>}
   <button className="junior-guide-button" onClick={help} disabled={locked} aria-label={'Aiutami, '+name}><JuniorCharacter id={profile.id} pose={active?'hint':'idle'}/><span className="junior-guide-name">{name}</span><b>💬 AIUTO</b></button>
  </aside>
 </>
}
export function JuniorCelebration({profile,locked=false}){
 const isTaz=profile.id==='ryan',[phase,setPhase]=useState(()=>window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches?'done':'action');
 useEffect(()=>{if(locked){setPhase('done');return;}if(phase!=='action')return;const t=setTimeout(()=>setPhase('done'),isTaz?1600:2350);return()=>clearTimeout(t)},[phase,locked,isTaz]);
 return <div className={'junior-celebration '+(isTaz?'celebrate-taz':'celebrate-sam')+' '+phase} data-celebration={profile.id} data-phase={phase} role="img" aria-label={isTaz?'Taz festeggia con il suo tornado':'Sam spegne il fuoco immaginario e fa il segno OK'}>
  {isTaz?<JuniorCharacter id="ryan" pose={phase==='action'?'spin':'idle'}/>:<><div className="sam-celebration-character"><JuniorCharacter id="jason" pose={phase==='action'?'spray':'ok'}/></div>{phase==='action'&&<div className="sam-fire-scene" aria-hidden="true"><div className="sam-foam"><span/><span/><span/><span/><span/></div><div className="sam-flame"><i/><b/><em/></div></div>}{phase==='done'&&<span className="sam-ok-mark" aria-hidden="true">👌</span>}</>}
 <div className="junior-celebration-caption">{isTaz?'Taz: Super!':'Sam: Missione compiuta!'}</div>
 </div>
}
