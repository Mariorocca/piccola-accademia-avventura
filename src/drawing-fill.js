// Separate contour and paint buffers: the printed line art is never changed.
// Every fill is stored as a tiny, deterministic tool operation (colour + point),
// not a screenshot. This preserves old vector strokes, undo, and storage limits.
export function makeOutlineMask({data,width,height}){
 const mask=new Uint8Array(width*height);
 for(let i=0,j=0;i<mask.length;i++,j+=4){
  const opacity=data[j+3]/255;
  const light=255+(Math.min(data[j],data[j+1],data[j+2])-255)*opacity;
  // Faint antialiased lines are still walls; white (including transparent) is not.
  mask[i]=light<218?1:0;
 }
 return mask;
}

function rgb(hex){
 const value=hex.slice(1);
 return (value.length===3?Array.from(value,c=>c+c).join(''):value).match(/../g).map(c=>parseInt(c,16));
}

// Four-connected queue search stops at the immutable outline and at a
// different existing paint colour. Thus a filled area can be recoloured by
// touching it, adjacent compartments stay separate, and a hand-drawn border
// can also delimit a new compartment. No recursion (large white backgrounds
// are common); each pixel is enqueued at most once.
export function floodFill(image,mask,x,y,hex){
 const {width:w,height:h,data}=image,n=w*h;
 x=Math.round(x);y=Math.round(y);
 if(!Number.isFinite(x)||!Number.isFinite(y)||x<0||x>=w||y<0||y>=h||mask.length!==n)return false;
 const first=y*w+x;if(mask[first])return false;
 const [r,g,b]=rgb(hex),offset=first*4;
 const opacity=data[offset+3]/255;
 const tr=255+(data[offset]-255)*opacity,tg=255+(data[offset+1]-255)*opacity,tb=255+(data[offset+2]-255)*opacity;
 if(Math.max(Math.abs(tr-r),Math.abs(tg-g),Math.abs(tb-b))<1)return false;
 const visited=new Uint8Array(n),queue=new Int32Array(n);
 let head=0,tail=0;
 function candidate(index){
  if(visited[index]||mask[index])return;
  visited[index]=1;
  const p=index*4,a=data[p+3]/255;
  if(Math.max(Math.abs(255+(data[p]-255)*a-tr),Math.abs(255+(data[p+1]-255)*a-tg),Math.abs(255+(data[p+2]-255)*a-tb))>42)return;
  queue[tail++]=index;
 }
 candidate(first);
 while(head<tail){
  const index=queue[head++],p=index*4;
  data[p]=r;data[p+1]=g;data[p+2]=b;data[p+3]=255;
  const col=index%w;
  if(col>0)candidate(index-1);
  if(col<w-1)candidate(index+1);
  if(index>=w)candidate(index-w);
  if(index<n-w)candidate(index+w);
 }
 // Extend only one pixel under the contour's antialiasing to remove a faint
 // pale edge at high zoom. Never traverse these pixels or overwrite a separate
 // coloured area; the original dark line stays visible above the paint layer.
 for(let i=0;i<tail;i++){
  const index=queue[i],col=index%w;
  if(col>0&&mask[index-1])edge(index-1);
  if(col<w-1&&mask[index+1])edge(index+1);
  if(index>=w&&mask[index-w])edge(index-w);
  if(index<n-w&&mask[index+w])edge(index+w);
 }
 function edge(index){
  const p=index*4;
  const a=data[p+3]/255;
  if(a===0||Math.max(Math.abs(255+(data[p]-255)*a-tr),Math.abs(255+(data[p+1]-255)*a-tg),Math.abs(255+(data[p+2]-255)*a-tb))<=42){
   data[p]=r;data[p+1]=g;data[p+2]=b;data[p+3]=255;
  }
 }
 return tail>0;
}
