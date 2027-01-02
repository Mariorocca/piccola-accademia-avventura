export const HOME='harbor';
export const ROUTES={
 harbor:[[49,86]],
 matematica:[[49,86],[49,75],[49,61],[35,59],[34,45],[34,35],[40,30],[40,25]],
 italiano:[[49,86],[49,75],[49,61],[35,59],[34,55]],
 logica:[[49,86],[49,75],[49,61],[49,57]],
 geometria:[[49,86],[49,75],[49,61],[65,59],[65,53]],
 geografia:[[49,86],[49,75],[49,61],[65,59],[66,38],[61,32],[53,29]],
 scienze:[[49,86],[47,82]],
 inglese:[[49,86],[52,84]],
 dattilografia:[[49,86],[49,75],[49,61],[35,59],[34,45],[34,35],[40,30],[42,22],[46,17]],
};
export const port=id=>(ROUTES[id]||ROUTES.harbor).at(-1);
export function voyagePath(from,to){
 const a=ROUTES[from]||ROUTES.harbor,b=ROUTES[to]||ROUTES.harbor;
 let i=0;while(i<Math.min(a.length,b.length)&&a[i][0]===b[i][0]&&a[i][1]===b[i][1])i++;
 const result=[...a.slice(Math.max(0,i-1)).reverse(),...b.slice(i)];
 return result.length?result:[port(to)];
}
export function routePosition(path,progress){
 const segments=path.slice(1).map((p,i)=>Math.hypot((p[0]-path[i][0])*1.5,p[1]-path[i][1]));
 const total=segments.reduce((a,b)=>a+b,0);if(!total)return{x:path[0][0],y:path[0][1],angle:0};
 let remaining=Math.max(0,Math.min(1,progress))*total;
 for(let i=0;i<segments.length;i++){
  if(remaining<=segments[i]||i===segments.length-1){
   const a=path[i],b=path[i+1],r=Math.min(1,remaining/segments[i]);
   return {x:a[0]+(b[0]-a[0])*r,y:a[1]+(b[1]-a[1])*r,angle:Math.atan2((b[1]-a[1]),(b[0]-a[0])*1.5)*180/Math.PI+90};
  }remaining-=segments[i];
 }
}

// Round corners without leaving their intended channels: 20% of adjoining
// segment length at most. Distance-based travel avoids speed spikes in curves.
export function smoothRoute(path){
 if(path.length<3)return path.map(p=>[...p]);
 const points=[[...path[0]]];
 for(let i=1;i<path.length-1;i++){
  const a=path[i-1],b=path[i],c=path[i+1];
  const d1=Math.hypot((b[0]-a[0])*1.5,b[1]-a[1]),d2=Math.hypot((c[0]-b[0])*1.5,c[1]-b[1]);
  const radius=Math.min(2.0,d1*.23,d2*.23);
  if(radius===0){points.push([...b]);continue;}
  const enter=b.map((v,j)=>v+(a[j]-v)*radius/d1),exit=b.map((v,j)=>v+(c[j]-v)*radius/d2);
  points.push(enter);
  for(let k=1;k<=12;k++){const t=k/12,q=1-t;points.push([q*q*enter[0]+2*q*t*b[0]+t*t*exit[0],q*q*enter[1]+2*q*t*b[1]+t*t*exit[1]]);}
 }
 points.push([...path.at(-1)]);
 return points;
}
export function travelDuration(path){
 const dist=path.slice(1).reduce((n,p,i)=>n+Math.hypot((p[0]-path[i][0])*1.5,p[1]-path[i][1]),0);
 return Math.min(3900,Math.max(1400,dist*25+800));
}
export function smoothHeading(from,to,amount=.18){
 return from+((((to-from)%360+540)%360)-180)*amount;
}
