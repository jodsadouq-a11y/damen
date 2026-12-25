// Percentages use basis points. Allocate display rounding residuals by largest remainder.
function capital21(before,amounts,stake){
 const total=amounts.reduce((n,v)=>n+v,0)
 if(!Number.isSafeInteger(total)||total<=0||!amounts.every(n=>Number.isSafeInteger(n)&&n>0)||!before.length||before.some(n=>!Number.isInteger(n)||n<0)||before.reduce((n,v)=>n+v,0)!==10000||!Number.isInteger(stake)||stake<=0||stake>10000)return null
 const split=(a,n,sum)=>{
  const result=a.map(v=>Number(BigInt(v)*BigInt(n)/BigInt(sum)))
  const order=a.map((v,i)=>({i,left:Number(BigInt(v)*BigInt(n)%BigInt(sum))})).sort((x,y)=>y.left-x.left)
  const remaining=n-result.reduce((x,y)=>x+y,0);for(let i=0;i<remaining;){result[order[i++].i]++}
  return result
 }
 const post=total*10000/stake
 return {before,amounts,stake,total,post,pre:post-total,after:[...split(before,10000-stake,10000),...split(amounts,stake,total)]}
}
