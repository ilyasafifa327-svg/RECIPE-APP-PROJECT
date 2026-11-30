const http=require('http');
const https=require('https');
const port=process.env.USDA_PROXY_PORT||8787;
const key=process.env.USDA_API_KEY;

http.createServer((req,res)=>{
  res.setHeader('Access-Control-Allow-Origin','*');
  res.setHeader('Content-Type','application/json');
  const url=new URL(req.url,'http://localhost');
  if(!url.pathname.startsWith('/api/usda/')){res.statusCode=404;return res.end(JSON.stringify({error:'Not found'}))}
  if(!key){res.statusCode=503;return res.end(JSON.stringify({error:'USDA_API_KEY is not configured on the server'}))}
  const upstream=new URL('https://api.nal.usda.gov/fdc/v1'+url.pathname.replace('/api/usda',''));
  url.searchParams.forEach((value,name)=>upstream.searchParams.set(name,value));
  upstream.searchParams.set('api_key',key);
  https.get(upstream,(response)=>{res.statusCode=response.statusCode||502;response.pipe(res)}).on('error',()=>{res.statusCode=502;res.end(JSON.stringify({error:'USDA upstream unavailable'}))});
}).listen(port,()=>console.log(`HERBÉLLE USDA proxy listening on http://localhost:${port}`));
