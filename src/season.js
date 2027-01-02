// The academy's climates use meteorological seasons in Switzerland.
// Explicit IANA timezone makes the calendar independent of device timezone.
export const TICINO_TIME_ZONE='Europe/Zurich';
const monthFormat=new Intl.DateTimeFormat('en-US',{timeZone:TICINO_TIME_ZONE,month:'numeric'});
const details={
 winter:{label:'Inverno',icon:'❄️',description:'Isole innevate',months:[12,1,2]},
 spring:{label:'Primavera',icon:'🌸',description:'Isole in fiore',months:[3,4,5]},
 summer:{label:'Estate',icon:'☀️',description:'Isole baciate dal sole',months:[6,7,8]},
 autumn:{label:'Autunno',icon:'🍂',description:'Isole dai colori dorati',months:[9,10,11]}
};
export const SEASONS=Object.keys(details);
export function seasonAt(date=new Date()){
 const month=Number(monthFormat.format(date));
 return SEASONS.find(season=>details[season].months.includes(month));
}
export function seasonInfo(season){return details[season]||details[seasonAt()];}
