// Local preview only. Production is a directory of static files.
import http from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
const root=resolve('dist');
const args=process.argv.slice(2);
const port=Number(process.env.PORT||args[args.indexOf('--port')+1]||4173);
const mime={'.mp3':'audio/mpeg','.pdf':'application/pdf','.epub':'application/epub+zip','.html':'text/html; charset=utf-8','.css':'text/css','.webp':'image/webp','.svg':'image/svg+xml','.xml':'application/xml','.txt':'text/plain'};
http.createServer(async(req,res)=>{
 try{
  let pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  // Also exercise the same output under the GitHub Pages project prefix.
  if(pathname.startsWith('/giordanosognatore/')) pathname=pathname.slice('/giordanosognatore'.length);
  let file=resolve(root,'.'+pathname);
  if(file!==root&&!file.startsWith(root+sep)){res.writeHead(403);return res.end();}
  if((await stat(file)).isDirectory()) file=resolve(file,'index.html');
  const type=mime[extname(file)]||'application/octet-stream';
  if(extname(file)==='.mp3'){
   const bytes=await readFile(file),length=bytes.length;
   const headers={'Content-Type':type,'Accept-Ranges':'bytes','Content-Length':length};
   const range=req.headers.range;
   if(range){
    const match=/^bytes=(\d*)-(\d*)$/.exec(range);
    const start=match&&match[1]?Number(match[1]):match&&match[2]?Math.max(0,length-Number(match[2])):NaN;
    const end=match&&match[1]&&match[2]?Math.min(length-1,Number(match[2])):length-1;
    if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start>=length||end<start){
     res.writeHead(416,{'Content-Range':`bytes */${length}`});return res.end();
    }
    res.writeHead(206,{...headers,'Content-Range':`bytes ${start}-${end}/${length}`,'Content-Length':end-start+1});return res.end(req.method==='HEAD'?undefined:bytes.subarray(start,end+1));
   }
   res.writeHead(200,headers);return res.end(req.method==='HEAD'?undefined:bytes);
  }
  res.writeHead(200,{'Content-Type':type});res.end(await readFile(file));
 }catch{res.writeHead(404,{'Content-Type':'text/html; charset=utf-8'});res.end(await readFile(resolve(root,'404.html')));}
}).listen(port,'0.0.0.0',()=>console.log(`Static preview ready on ${port}`));
