// Preserve old saved multiple-choice answers (0,1,2) and grade new typed text.
// Capitalization and outer whitespace are incidental; spelling and punctuation
// remain significant in Italian. Non-language activities may ignore accents.
export const isWritten=q=>q?.responseMode==='written';
export function normalizeWritten(q,value){
 if(typeof value!=='string')return null;
 const cleaned=value.normalize('NFC').trim().replace(/\s+/g,' ').replace(/[’‘]/g,"'").toLocaleLowerCase('it');
 if(!cleaned)return null;
 if(q.inputKind==='number')return /^\d{1,5}$/.test(cleaned)?String(Number(cleaned)):cleaned;
 return q.ignoreAccent?cleaned.normalize('NFD').replace(/\p{Diacritic}/gu,''):cleaned;
}
export const answerPresent=(q,value)=>isWritten(q)?typeof value==='string'&&value.trim().length>0:Number.isInteger(value)&&value>=0&&value<3;
export const correctAnswer=q=>isWritten(q)?q.correctText:q.a[q.ok];
export function answerCorrect(q,value){
 if(!answerPresent(q,value))return false;
 if(!isWritten(q))return value===q.ok;
 const normalized=normalizeWritten(q,value);
 return [q.correctText,...(Array.isArray(q.acceptedAnswers)?q.acceptedAnswers:[])].some(a=>normalizeWritten(q,a)===normalized);
}
export function validQuestion(q){
 return Boolean(q&&typeof q.q==='string'&&q.q&&typeof q.hint==='string'&&(isWritten(q)?typeof q.correctText==='string'&&q.correctText.trim().length>0&&['text','number'].includes(q.inputKind):Array.isArray(q.a)&&q.a.length===3&&Number.isInteger(q.ok)&&q.ok>=0&&q.ok<3));
}
export const countAnswers=draft=>Array.isArray(draft?.questions)?draft.questions.filter((q,i)=>answerPresent(q,draft.answers?.[i])).length:0;
