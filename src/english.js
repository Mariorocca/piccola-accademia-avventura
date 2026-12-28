// A first, visual vocabulary course: no prior English knowledge is assumed.
const noun=(id,en,it,articleEn,articleIt,gender='m')=>({
 id,en,it,group:'Oggetti e natura',visual:{kind:'photo',src:'/english/'+id+'.webp'},
 medium:`This is ${articleEn} ${en}.`,mediumIt:`${gender==='f'?'Questa':'Questo'} è ${articleIt} ${it}.`,
 hard:`I see ${articleEn} ${en}.`,hardIt:`Vedo ${articleIt} ${it}.`
});
const color=(id,en,it,hex,feminine)=>({id,en,it,group:'Colori',visual:{kind:'color',value:hex},
 medium:`It is ${en}.`,mediumIt:`È ${it}.`,hard:`My ball is ${en}.`,hardIt:`La mia palla è ${feminine}.`});
const number=(id,en,it,n)=>({id,en,it,group:'Numeri',visual:{kind:'number',value:n},
 medium:`I see ${en}.`,mediumIt:`Ne vedo ${it}.`,hard:`I have ${en} ${n===1?'ball':'balls'}.`,hardIt:`Ho ${n===1?'un':it} ${n===1?'pallone':'palloni'}.`});
const social=(id,en,it,icon,medium,mediumIt,hard,hardIt)=>({id,en,it,group:'Saluti e gentilezza',visual:{kind:'emoji',value:icon},medium,mediumIt,hard,hardIt});
export const ENGLISH_WORDS=[
 noun('cat','cat','gatto','a','un'),noun('dog','dog','cane','a','un'),noun('bird','bird','uccello','a','un'),noun('fish','fish','pesce','a','un'),noun('rabbit','rabbit','coniglio','a','un'),
 noun('ball','ball','pallone','a','un'),noun('book','book','libro','a','un'),noun('pencil','pencil','matita','a','una','f'),noun('car','car','automobile','a','un’','f'),noun('house','house','casa','a','una','f'),
 noun('apple','apple','mela','an','una','f'),noun('banana','banana','banana','a','una','f'),noun('tree','tree','albero','a','un'),noun('flower','flower','fiore','a','un'),noun('sun','sun','sole','the','il'),
 color('red','red','rosso','#e73b3b','rossa'),color('blue','blue','blu','#327cdc','blu'),color('green','green','verde','#34a36a','verde'),color('yellow','yellow','giallo','#f8ce39','gialla'),color('white','white','bianco','#ffffff','bianca'),
 number('one','one','uno',1),number('two','two','due',2),number('three','three','tre',3),number('four','four','quattro',4),number('five','five','cinque',5),
 social('hello','hello','ciao (quando arrivi)','👋','Hello, Ethan!','Ciao, Ethan!','Hello, how are you?','Ciao, come stai?'),
 social('goodbye','goodbye','arrivederci','👋','Goodbye, Ethan!','Arrivederci, Ethan!','Goodbye, see you tomorrow!','Arrivederci, ci vediamo domani!'),
 social('thanks','thank you','grazie','🤝','Thank you, Ethan!','Grazie, Ethan!','Thank you very much!','Grazie mille!'),
 social('please','please','per favore','🙏','Water, please.','Acqua, per favore.','Can I have a ball, please?','Posso avere un pallone, per favore?'),
 social('morning','good morning','buongiorno','🌅','Good morning, Ethan!','Buongiorno, Ethan!','Good morning, how are you?','Buongiorno, come stai?'),
 noun('lion','lion','leone','a','un'),color('black','black','nero','#1b2935','nera')
].map(w=>({...w,mediumIt:w.mediumIt.replace('un’ ','un’'),hardIt:w.hardIt.replace('un’ ','un’')}));
export const englishWord=id=>ENGLISH_WORDS.find(w=>w.id===id);
export const englishLesson=questions=>[...new Set((questions||[]).map(q=>q.wordId).filter(Boolean))].map(englishWord).filter(Boolean);
const rotate=(a,n)=>Array.from({length:a.length},(_,i)=>a[(n+i)%a.length]);
function random(seed){let s=seed>>>0;return ()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}}
function shuffle(a,rng){let b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(rng()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
const pickForm=(w,level)=>level==='medio'?[w.medium,w.mediumIt]:level==='difficile'?[w.hard,w.hardIt]:[w.en,w.it];
export const ENGLISH_LEVEL_COUNT=ENGLISH_WORDS.length*2;
export function generateEnglishQuestions(level,round=0,previous=[]){
 const r=Math.max(0,Math.trunc(Number(round)||0));
 const excluded=new Set(previous.map(q=>q.wordId).filter(Boolean));
 const selected=rotate(ENGLISH_WORDS,r*5%ENGLISH_WORDS.length).filter(w=>!excluded.has(w.id)).slice(0,5);
 const rng=random(2181+r*419+level.length*109);
 const items=[];
 for(const [i,w] of selected.entries()){
  const [en,it]=pickForm(w,level),others=[selected[(i+1)%5],selected[(i+2)%5]],forms=others.map(x=>pickForm(x,level));
  const easy=level==='facile';
  const q1=easy?`Guarda: ${w.it}. Come si dice in inglese?`:`Come si dice in inglese “${it}”?`;
  const q2=easy?`Che cosa significa “${en}”?`:`Ascolta o leggi: “${en}” Che cosa significa?`;
  const cards=[
   {q:q1,a:[en,...forms.map(f=>f[0])],correct:en,answerLanguage:'en',audioPrompt:null,hint:`Osserva l’immagine e ricorda la parola che abbiamo imparato: ${w.it}.`,extraHints:[`In inglese inizia con “${en[0].toUpperCase()}”.`,`Ascolta e ripeti: ${en}.`,`Ricorda: ${it} = ${en}.`]},
   {q:q2,a:[it,...forms.map(f=>f[1])],correct:it,answerLanguage:'it',audioPrompt:en,hint:`Ripensa all’immagine e alla lezione. Puoi ascoltare la parola o la frase.`,extraHints:[`In italiano inizia con “${it[0].toUpperCase()}”.`,`Ascolta di nuovo: ${en}.`,`Ricorda: ${en} significa ${it}.`]}
  ];
  for(const card of cards){
   const a=shuffle(card.a,rng);
   items.push({...card,a,ok:a.indexOf(card.correct),wordId:w.id,visual:w.visual,englishText:en,italianText:it});
  }
 }
 return shuffle(items,rng);
}

// Bundled local MP3 pronunciation, played only on a user action.
// Unlike device speech synthesis, this does not need a preinstalled voice.
export function englishAudioPath(phrase){
 const text=String(phrase||'').trim().toLowerCase();
 for(const w of ENGLISH_WORDS){
  for(const [kind,value] of [['word',w.en],['medium',w.medium],['hard',w.hard]])if(value.toLowerCase()===text)return '/english/audio/'+w.id+'-'+kind+'.mp3';
 }
 return null;
}
