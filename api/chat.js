export const config={runtime:'edge'};
export default async function handler(req){
  if(req.method!=='POST')return new Response('method not allowed',{status:405});
  const key=req.headers.get('x-api-key');
  if(!key)return new Response(JSON.stringify({error:'missing api key'}),{status:400,headers:{'Content-Type':'application/json'}});
  const body=await req.json();
  const upstream=await fetch('https://api.deepseek.com/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+key},body:JSON.stringify({...body,stream:true})});
  return new Response(upstream.body,{status:upstream.status,headers:{'Content-Type':upstream.headers.get('content-type')||'text/event-stream','Cache-Control':'no-cache'}});
}
