import React,{useEffect,useId,useRef,useState} from 'react';
import Listen from './preschool-audio.jsx';
import {privatePortrait} from './portrait.js';
import './junior-guide.css';
const HELP={
 colors:'Guarda il colore grande. Cerca quello uguale.',
 shapes:'Guarda i contorni della forma grande.',
 numbers:'Conta i pallini, poi conta gli oggetti.',
 pairs:'Guarda la figura grande e cerca la sua gemella.',drawing:'Scegli un colore e usa la matita o il pennarello. La gomma cancella i segni.',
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
  {spin&&<g className="taz-tornado"><path d="M20 119C23 97 188 96 199 122C188 154 149 193 110 225C72 208 45 169 20 119Z" fill="#9d683c" stroke="#593b23" strokeWidth="3"/><path d="M26 129C82 155 153 151 193 128M41 158C101 182 137 177 177 153M66 186Q113 206 153 185" fill="none" stroke="#744a2b" strokeWidth="14" strokeLinecap="round"/><g className="taz-swirl" fill="none" strokeLinecap="round" strokeWidth="8"><path d="M9 126C35 154 154 160 210 125" stroke="#f3cc87"/><path d="M15 157C64 192 162 184 200 157" stroke="#dfad71"/><path d="M44 187C88 214 152 213 175 185" stroke="#f4ce8c"/><path d="M84 215Q119 233 146 212" stroke="#e7b876"/></g><g className="taz-dust" fill="#ffe3ab" opacity=".85"><ellipse cx="24" cy="208" rx="12" ry="7"/><ellipse cx="190" cy="222" rx="15" ry="7"/><circle cx="12" cy="184" r="5"/><circle cx="203" cy="179" r="4"/></g></g>}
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
  {spray&&<g className="sam-hose"><path d="M4 242Q42 265 91 237Q116 222 111 185L109 154Q113 141 134 141L183 142" fill="none" stroke="#9b5728" strokeWidth="13" strokeLinecap="round"/><path d="M4 239Q42 261 91 234Q112 219 108 184L106 154Q110 137 134 138L183 139" fill="none" stroke="#e8b45c" strokeWidth="8" strokeLinecap="round"/><path d="M134 137L176 137L190 131L205 134V148L190 150L176 144H134Z" fill="#596777" stroke="#233a4b" strokeWidth="3" strokeLinejoin="round"/><path d="M187 131V150" stroke="#b4c4c9" strokeWidth="5"/><path d="M204 134V148" stroke="#e8d78b" strokeWidth="4"/><path d="M128 132Q136 130 140 137L139 145Q136 150 128 146L122 141Z" fill="url(#samface)" stroke="#ad704b" strokeWidth="2"/></g>}
 </svg>
}
// The animated scene uses the owner's exact encrypted reference, clipped into
// character layers in the browser. The source, key, and decoded image never leave
// the browser; the original vector characters below are only the offline fallback.
async function cleanReferenceBackground(url,id){
 // Local chroma cleanup complements the precise clip paths. Keep the original
 // encrypted file unchanged and never persist the temporary transparent pixels.
 try{
  const img=new Image();img.src=url;await img.decode();
  const canvas=document.createElement('canvas');canvas.width=img.naturalWidth;canvas.height=img.naturalHeight;
  const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(img,0,0);
  const pixels=ctx.getImageData(0,0,canvas.width,canvas.height),d=pixels.data,w=canvas.width;
  for(let i=0;i<d.length;i+=4){
   const r=d[i],g=d[i+1],b=d[i+2],x=(i/4)%w,y=Math.floor(i/4/w);
   if(id==='sam'){
    const min=Math.min(r,g,b),max=Math.max(r,g,b);
    if(min>238&&max-min<15)d[i+3]=Math.round(255*Math.max(0,Math.min(1,(250-min)/12)));
   }else{
    const mouth=x>288&&x<613&&y>300&&y<530,eyes=x>386&&x<565&&y>260&&y<393;
    const yellow=r>135&&g>125&&g>b+65&&r>b+65;
    const blue=b>r+17&&b>g+8&&b>100;
    const red=r>114&&r>g+35&&r>b+21&&g<r*.70;
    const pink=r>145&&r>g+17&&r>b+9&&b>=g*.86;
    const orange=r>143&&g>75&&r-g>20&&g-b>20;
    const lightGround=y>782&&r>139&&g>93;
    if(lightGround||(!eyes&&(yellow||blue))||(!mouth&&!eyes&&(red||pink||orange)))d[i+3]=0;
   }
  }
  ctx.putImageData(pixels,0,0);
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
  return blob?URL.createObjectURL(blob):url;
 }catch{return url;}
}
function useReferenceImage(id){
 const hasReference=/^[A-Za-z0-9_-]{43}$/.test(new URLSearchParams(location.hash.slice(1)).get('portrait')||'');
 const [image,setImage]=useState(null),[pending,setPending]=useState(hasReference);
 useEffect(()=>{
  let stopped=false,original,processed;setImage(null);setPending(hasReference);if(!hasReference)return;
  privatePortrait(id).then(async value=>{
   original=value;if(!value){if(!stopped)setPending(false);return;}
   if(stopped){URL.revokeObjectURL(value);return;}
   processed=await cleanReferenceBackground(value,id);
   if(processed!==original){URL.revokeObjectURL(original);original=null;}
   if(!stopped){setImage(processed);setPending(false);}else URL.revokeObjectURL(processed);
  });
  return()=>{stopped=true;if(original)URL.revokeObjectURL(original);if(processed&&processed!==original)URL.revokeObjectURL(processed)};
 },[id,hasReference]);
 return {image,pending};
}
const TAZ_OUTLINE='M151 119 Q146 92 153 78 Q164 70 175 81 L180 117 192 115 Q186 77 198 69 Q211 62 216 80 L219 119 205 155 Q221 174 240 171 L263 154 Q287 142 302 154 Q312 167 299 177 L267 183 240 215 231 257 230 297 259 313 280 293 301 275 324 278 344 267 350 244 365 237 377 237 373 223 385 227 399 247 413 252 427 234 456 220 488 213 479 230 469 254 487 270 481 241 491 246 503 274 513 254 522 260 528 285 546 286 566 268 582 247 586 268 577 293 610 308 615 322 596 318 615 343 605 358 627 366 647 385 648 407 659 432 657 465 674 504 687 546 687 582 704 622 725 639 749 626 762 622 776 625 791 635 810 638 817 647 805 657 778 659 761 650 757 663 779 671 806 682 815 691 801 702 782 700 759 688 742 687 722 711 701 733 686 744 671 738 660 722 659 702 667 676 645 650 628 618 608 576 593 550 590 599 572 637 549 683 527 716 541 746 553 784 578 825 598 860 631 874 671 873 710 870 730 877 739 892 730 908 715 918 694 921 677 926 646 927 619 919 590 913 551 902 520 903 484 887 468 856 461 828 455 797 430 813 418 842 425 860 445 871 451 880 443 893 416 898 385 899 365 910 331 922 294 942 267 949 256 942 258 931 236 932 235 919 257 896 289 882 320 871 350 866 370 848 370 826 359 815 356 789 355 764 336 745 317 711 303 674 283 627 274 583 270 547 263 507 249 471 246 429 258 401 249 383 233 381 227 366 213 383 197 380 191 358 179 371 177 348 182 303 185 263 191 233 187 207 168 190 149 174 142 159 141 131Z';
function TazReferenceScene({phase,image}){
 const uid=useId().replace(/:/g,''),clip=uid+'taz',headclip=uid+'tazhead',blur=uid+'blur',tornado=uid+'vortex',shadow=uid+'shade';
 if(!image)return <Taz pose={phase==='action'?'spin':'idle'}/>;
 return <svg className="junior-character taz-reference-scene" viewBox="0 0 560 440" aria-hidden="true" data-reference-action="ryan">
  <defs><clipPath id={clip}><path d={TAZ_OUTLINE}/></clipPath><clipPath id={headclip}><path d="M245 305L270 280 302 270 340 267 349 249 371 239 376 225 398 245 416 253 438 226 484 211 472 251 489 267 486 241 507 275 522 253 529 281 550 282 582 248 586 268 577 292 610 311 614 327 603 329 625 363 649 382 653 419 632 467 601 496 565 516 522 540 473 557 414 557 371 545 326 521 286 487 267 452 258 409 254 390 246 367Z"/></clipPath><filter id={blur} x="-40%" width="180%" y="-35%" height="180%"><feGaussianBlur stdDeviation="5 0.6"/></filter>
   <radialGradient id={shadow}><stop stopColor="#243020" stopOpacity=".65"/><stop offset="1" stopColor="#243020" stopOpacity="0"/></radialGradient>
   <linearGradient id={tornado} x1="0" x2="1" y1="0" y2=".3"><stop stopColor="#4d2828"/><stop offset=".2" stopColor="#8d5a4a"/><stop offset=".47" stopColor="#e0c499"/><stop offset=".75" stopColor="#81574b"/><stop offset="1" stopColor="#442725"/></linearGradient>
  </defs>
  <ellipse cx="280" cy="405" rx="138" ry="20" fill={'url(#'+shadow+')'}/>
  <g className={phase==='action'?'ref-taz-stage ref-spinning':'ref-taz-stage ref-praise'}>
   <g className="ref-taz-pose">
    <g transform="translate(82 -1) scale(.415)"><image href={image} width="977" height="1200" clipPath={'url(#'+clip+')'}/></g>
   </g>
   {phase==='action'&&<g className="taz-tornado ref-taz-vortex">
    <g filter={'url(#'+blur+')'} opacity=".8"><path d="M116 117C123 95 403 86 443 123C479 165 389 190 410 210C439 248 350 266 359 283C385 312 310 367 280 407C221 374 180 338 196 319C214 299 143 267 163 246C193 219 107 191 142 170C169 148 98 143 116 117Z" fill={'url(#'+tornado+')'}/></g>
    <g className="ref-taz-head-spin"><g transform="translate(90 -35) scale(.415)"><image href={image} width="977" height="1200" clipPath={'url(#'+headclip+')'}/></g></g>
    <g className="ref-taz-bands" strokeLinecap="round" fill="none"><path d="M102 132Q280 203 454 132M134 202Q283 260 427 198M169 262Q280 310 388 261M196 316Q281 359 359 310M240 369Q282 389 321 363" stroke="#d5a987" strokeWidth="20" opacity=".75"/><path d="M85 111Q270 71 468 108M112 168Q282 212 444 165M149 227Q284 277 409 223M191 286Q285 331 370 280M212 344Q282 376 333 339" stroke="#fff1c3" strokeWidth="9" opacity=".7"/><path d="M104 143Q277 212 456 143M144 219Q281 264 419 213M185 279Q280 322 377 277" stroke="#4c2a26" strokeWidth="10" opacity=".7"/></g>
    <g className="ref-taz-dust" fill="#ffde9a" opacity=".8"><ellipse cx="125" cy="386" rx="20" ry="9"/><ellipse cx="431" cy="381" rx="25" ry="8"/><ellipse cx="177" cy="410" rx="17" ry="5"/><ellipse cx="370" cy="414" rx="20" ry="6"/></g>
    <g className="ref-taz-speed-lines" fill="none" stroke="#f3d4ac" strokeWidth="6" strokeLinecap="round"><path d="M78 106L42 99M98 245L63 251M473 165L518 157M425 303L484 315M148 326L105 345"/></g>
   </g>}
  </g>
 </svg>
}
const SAM_BODY='M119 167 Q140 166 155 173 Q183 170 214 169 Q239 181 245 208 L239 270 240 355 231 360 230 459 Q248 470 245 482 L242 492 206 496 187 489 177 468 170 470 166 486 152 496 121 494 113 485 119 467 130 460 127 361 113 357 116 298 119 245 114 217Z';
const SAM_HEAD='M131 101 Q131 76 145 57 Q161 37 185 30 Q216 24 236 46 Q252 62 257 83 L259 109 Q258 129 248 138 L232 141 229 155 217 163 199 171 174 170 158 157 156 143 144 133 Q138 124 131 101Z';
function SamReferenceScene({phase,image}){
 const uid=useId().replace(/:/g,''),body=uid+'body',head=uid+'head',helmet=uid+'helmet',sleeve=uid+'sleeve',skin=uid+'skin',hose=uid+'hose',metal=uid+'metal',water=uid+'water',fire=uid+'fire',smoke=uid+'smoke';
 if(!image)return <Sam pose={phase==='action'?'spray':'ok'}/>;
 return <svg className="junior-character sam-reference-scene" viewBox="0 0 560 440" aria-hidden="true" data-reference-action="jason">
  <defs>
   <clipPath id={body}><path d={SAM_BODY}/></clipPath><clipPath id={head}><path d={SAM_HEAD}/></clipPath><clipPath id={helmet}><path d="M132 100Q132 77 148 57L173 63 171 80 162 95 151 113 142 117Z"/></clipPath>
   <linearGradient id={sleeve} x1=".2" y1="0" x2=".8" y2="1"><stop stopColor="#363c80"/><stop offset=".5" stopColor="#263262"/><stop offset="1" stopColor="#141c46"/></linearGradient>
   <linearGradient id={skin} x1="0" y1="0" x2=".9" y2="1"><stop stopColor="#f9d2a1"/><stop offset=".5" stopColor="#dca878"/><stop offset="1" stopColor="#9b6945"/></linearGradient>
   <linearGradient id={hose} x1="0" y1="0" x2="1" y2=".1"><stop stopColor="#edc17c"/><stop offset=".5" stopColor="#d99a43"/><stop offset="1" stopColor="#976025"/></linearGradient>
   <linearGradient id={metal} x2="0" y2="1"><stop stopColor="#dae8eb"/><stop offset=".38" stopColor="#8c9fad"/><stop offset=".64" stopColor="#344455"/><stop offset="1" stopColor="#142b40"/></linearGradient>
   <linearGradient id={water} x1="0" x2="1"><stop stopColor="#f0fcff"/><stop offset=".5" stopColor="#a5e7ff"/><stop offset="1" stopColor="#6cd0f6" stopOpacity=".2"/></linearGradient>
   <linearGradient id={fire} x2="0" y2="1"><stop stopColor="#f9d867"/><stop offset=".48" stopColor="#ff9b31"/><stop offset="1" stopColor="#cc4a22"/></linearGradient>
   <radialGradient id={smoke}><stop stopColor="#9cbbc4" stopOpacity=".75"/><stop offset="1" stopColor="#9cbbc4" stopOpacity="0"/></radialGradient>
  </defs>
  <ellipse cx={phase==='action'?182:280} cy="411" rx="110" ry="16" fill="#183047" opacity=".4"/>
  <g className={'ref-sam-figure '+(phase==='action'?'ref-sam-spraying':'ref-sam-turn')} transform={'translate('+(phase==='action'?39:137)+' -1) scale(.81)'}>
   {/* Original trousers, boots, dark tunic, buttons, belt and insignia. */}
   <image href={image} width="484" height="500" clipPath={'url(#'+body+')'}/>
   <g className="ref-sam-head" style={{transformOrigin:'195px 158px'}}>
    <image href={image} width="484" height="500" clipPath={'url(#'+head+')'}/><g clipPath={'url(#'+helmet+')'}><image href={image} width="484" height="500" transform="translate(390 0) scale(-1 1)"/></g>
   </g>
   {phase==='action'?<>
     <g className="ref-sam-arms">
      <path d="M122 177Q100 170 88 192Q77 218 95 248L140 275L149 253L117 224L137 203Q141 187 122 177Z" fill={'url(#'+sleeve+')'} stroke="#17234b" strokeWidth="2"/><path d="M96 236L108 219L127 232L117 250Z" fill="#c4cdd9"/>
      <path d="M221 175Q244 177 253 202L252 220 285 242 274 260 233 239Q220 231 217 213Z" fill={'url(#'+sleeve+')'} stroke="#17234b" strokeWidth="2"/><path d="M263 229L254 246 267 254 278 237Z" fill="#c4cdd9"/>
      <path d="M137 252Q148 247 158 258L177 258 180 272 153 278Q143 280 137 273Z" fill={'url(#'+skin+')'} stroke="#ad784e" strokeWidth="2"/>
      <path d="M273 242Q284 237 291 242L309 250 307 266 285 268Q276 265 271 258Z" fill={'url(#'+skin+')'} stroke="#ad784e" strokeWidth="2"/>
     </g>
     <g className="sam-hose ref-sam-hose"><path d="M-16 493Q50 520 119 473Q164 442 162 350L157 274Q173 251 215 258L284 258" fill="none" stroke="#633b23" strokeWidth="18" strokeLinecap="round"/><path d="M-16 490Q50 515 119 469Q161 435 158 350L153 274Q169 246 215 253L284 253" fill="none" stroke={'url(#'+hose+')'} strokeWidth="12" strokeLinecap="round"/>
     <path d="M225 248H280L308 242 332 246 335 264 310 268 280 262H225Z" fill={'url(#'+metal+')'} stroke="#263d4c" strokeWidth="2"/><path d="M322 244L323 265" stroke="#f0bf65" strokeWidth="7"/><path d="M305 242L307 268" stroke="#889fae" strokeWidth="4"/>
     <path d="M269 242Q277 235 287 240L292 249 287 258 277 261Q270 258 269 251Z" fill={'url(#'+skin+')'} stroke="#ac7756" strokeWidth="2"/>
     </g>
    </>:<>
      <path d="M122 177Q104 175 94 193L98 287 116 313 133 305 127 278 139 195Z" fill={'url(#'+sleeve+')'} stroke="#17234b" strokeWidth="2"/><path d="M101 279H127L129 296 109 298Z" fill="#c4cdd9"/><path d="M109 300L126 296 132 313Q133 325 122 329L116 324Z" fill={'url(#'+skin+')'} stroke="#ad784e" strokeWidth="2"/>
      <g className="sam-ok-arm ref-sam-ok"><path d="M224 177Q244 175 253 190L265 222 280 190 301 197 282 247Q273 257 256 248L237 228 218 197Z" fill={'url(#'+sleeve+')'} stroke="#17234b" strokeWidth="2"/><path d="M278 194L283 181 303 188 300 203Z" fill="#c4cdd9"/>
      <path d="M283 183Q276 173 282 163L291 156 293 143Q295 136 301 141L303 155 308 134Q312 126 317 134L317 155 323 138Q328 132 332 141L329 160Q340 151 344 156Q347 162 338 170L325 185Q313 195 300 192Z" fill={'url(#'+skin+')'} stroke="#aa764f" strokeWidth="2"/><circle cx="289" cy="168" r="10" fill="none" stroke="#b67b52" strokeWidth="6"/><circle cx="289" cy="168" r="5.5" fill="#32617a"/></g>
    </>}
  </g>
  {phase==='action'&&<g className="ref-sam-fire-scene"><g className="sam-flame-svg"><path d="M437 390Q396 369 416 331Q425 309 430 290Q442 314 450 320Q473 298 468 267Q505 298 497 327Q503 311 511 313Q547 366 494 389Z" fill={'url(#'+fire+')'}/><path d="M450 385Q430 365 445 344L456 323Q457 342 465 348Q483 328 483 317Q513 359 483 386Z" fill="#ffe378"/><path d="M462 385Q454 373 471 353Q476 371 483 385Z" fill="#fff1be"/></g>
   <g className="sam-water ref-sam-water"><path d="M312 205Q380 179 468 344" fill="none" stroke={'url(#'+water+')'} strokeWidth="12" strokeLinecap="round"/><path className="sam-water-flow" d="M312 205Q380 179 468 344" fill="none" stroke="#e5fbff" strokeDasharray="9 18" strokeWidth="5" strokeLinecap="round"/><path d="M312 205Q393 195 483 337" fill="none" stroke="#bcefff" strokeOpacity=".42" strokeWidth="3"/><g className="sam-foam-svg" fill="#d7f7ff"><circle cx="461" cy="340" r="5"/><circle cx="475" cy="326" r="3"/><circle cx="485" cy="345" r="4"/><ellipse cx="451" cy="350" rx="3" ry="6" transform="rotate(30 451 350)"/></g></g>
   <g className="ref-sam-mist" fill={'url(#'+smoke+')'}><ellipse cx="465" cy="333" rx="38" ry="26"/><ellipse cx="495" cy="313" rx="29" ry="25"/></g>
  </g>}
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
 const isTaz=profile.id==='ryan',{image:reference,pending}=useReferenceImage(isTaz?'taz':'sam');
 const motionQuery=()=>window.matchMedia?.('(prefers-reduced-motion: reduce)');
 const [reduce,setReduce]=useState(()=>Boolean(motionQuery()?.matches));
 const [phase,setPhase]=useState(()=>motionQuery()?.matches?'done':'action');
 const [visible,setVisible]=useState(!locked),dialog=useRef(null),dismissButton=useRef(null);
 const dismiss=()=>setVisible(false);
 useEffect(()=>{
  const query=motionQuery(),change=()=>setReduce(Boolean(query?.matches));
  query?.addEventListener?.('change',change);return()=>query?.removeEventListener?.('change',change);
 },[]);
 useEffect(()=>{if(locked)setVisible(false);},[locked]);
 useEffect(()=>{
  if(!visible||locked||pending||phase!=='action')return;
  if(reduce){setPhase('done');return;}
  const t=setTimeout(()=>setPhase('done'),isTaz?2350:2950);return()=>clearTimeout(t);
 },[phase,locked,visible,reduce,isTaz,pending]);
 useEffect(()=>{
  const el=dialog.current;if(!visible||locked||!el)return;
  const previous=document.activeElement;
  if(!el.open)el.showModal();
  dismissButton.current?.focus({preventScroll:true});
  return()=>{if(el.open)el.close();if(previous?.isConnected)previous.focus?.({preventScroll:true});};
 },[visible,locked,isTaz]);
 useEffect(()=>{if(!visible||locked||pending)return;const t=setTimeout(()=>setVisible(false),isTaz?5400:6100);return()=>clearTimeout(t)},[visible,locked,isTaz,pending]);
 if(!visible||locked)return null;
 return <dialog ref={dialog} className={'junior-celebration-dialog '+(isTaz?'celebrate-taz':'celebrate-sam')} aria-labelledby="junior-celebration-title" onCancel={e=>{e.preventDefault();dismiss();}} data-reduced-motion={reduce?'true':'false'}>
  <div className="junior-celebration-card">
   <p className="junior-celebration-eyebrow">⭐ {guideName(profile.id)} · MISSIONE COMPIUTA!</p>
   <h2 id="junior-celebration-title">Grande, {profile.name}!</h2>
   <div className={'junior-celebration '+(isTaz?'celebrate-taz':'celebrate-sam')+' '+phase+(reference?' reference-scene':'')} data-celebration={profile.id} data-phase={phase} aria-hidden="true">
    <span className="junior-celebration-stars">✦</span><span className="junior-celebration-stars second">✧</span>
    {pending?<span className="junior-celebration-wait">⭐</span>:reference?(isTaz?<TazReferenceScene phase={phase} image={reference}/>:<SamReferenceScene phase={phase} image={reference}/>):<>{isTaz?<div className="taz-celebration-character"><JuniorCharacter id="ryan" pose={phase==='action'?'spin':'idle'}/></div>:<><div className="sam-celebration-character"><JuniorCharacter id="jason" pose={phase==='action'?'spray':'ok'}/></div>{phase==='action'&&<div className="sam-fire-scene"><svg className="sam-water" viewBox="0 0 400 270"><defs><linearGradient id="waterJet"><stop stopColor="#e0fbff"/><stop offset="1" stopColor="#55bfee" stopOpacity=".3"/></linearGradient></defs><path d="M205 144Q249 110 345 176" stroke="url(#waterJet)" strokeWidth="9" fill="none" strokeLinecap="round"/><path className="sam-water-flow" d="M205 143Q249 110 345 176" stroke="#e4faff" opacity=".85" strokeWidth="4" strokeDasharray="8 12" fill="none" strokeLinecap="round"/></svg><div className="sam-foam"><span/><span/><span/><span/><span/></div><div className="sam-flame"><i/><b/><em/></div></div>}{phase==='done'&&<span className="sam-ok-mark">👌</span>}</>}</>}

   </div>
   <p className="junior-celebration-call" role="status">{phase==='action'?(isTaz?'TURBO TAZ!':'ACQUA IN AZIONE!'):(isTaz?'BRAVISSIMO, RYAN!':'MISSIONE COMPIUTA, JASON!')}</p>
   <button ref={dismissButton} type="button" className="junior-celebration-dismiss" onClick={dismiss}>Continua l’avventura →</button>
  </div>
 </dialog>
}
