const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const build=require('./build.cjs');
const root=path.resolve(__dirname,'..');
const port=Number(process.env.PORT||3002);
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png','.ico':'image/x-icon','.woff2':'font/woff2'};
async function main(){
 await build();
 const server=http.createServer(async(req,res)=>{
  let name;
  try{name=decodeURIComponent(new URL(req.url,'http://localhost').pathname);}catch{res.writeHead(400).end();return;}
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405).end();return;}
  if(name==='/'||name==='/index.html'||/^\/r\/[a-z\d_-]+\/?$/i.test(name))name='/index.html';
  if(!['/index.html','/tailwind.css','/app.js','/config.js'].includes(name)&&!/^\/assets\/[a-z\d_.-]+$/i.test(name)){res.writeHead(404).end('Not found');return;}
  try{const contents=await fs.promises.readFile(path.join(root,name));res.writeHead(200,{'Content-Type':types[path.extname(name)]||'application/octet-stream','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(req.method==='HEAD'?undefined:contents);}catch{res.writeHead(404).end('Not found');}
 });
 server.listen(port,'127.0.0.1',()=>console.log(`Referral page UI: http://localhost:${port}/r/NUSR957`));
 let timer;let queue=Promise.resolve();
 for(const file of ['styles.css','index.html','app.js'])fs.watch(path.join(root,file),()=>{clearTimeout(timer);timer=setTimeout(()=>{queue=queue.then(build).catch(console.error)},150)});
}
main().catch(error=>{console.error(error);process.exitCode=1});
