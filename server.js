const http=require("http"),fs=require("fs"),path=require("path");
const root=__dirname,port=Number(process.env.PORT||3000);
const mime={".html":"text/html; charset=utf-8",".css":"text/css; charset=utf-8",".js":"application/javascript; charset=utf-8",".json":"application/json; charset=utf-8",".txt":"text/plain; charset=utf-8"};
http.createServer((req,res)=>{let pathname;try{pathname=decodeURIComponent(new URL(req.url,"http://localhost").pathname)}catch{res.writeHead(400);return res.end("Bad Request")}
if(pathname==="/")pathname="/index.html";const file=path.resolve(root,"."+pathname);
if(!file.startsWith(root+path.sep)){res.writeHead(403);return res.end("Forbidden")}
fs.stat(file,(err,st)=>{if(err||!st.isFile()){res.writeHead(404);return res.end("Not Found")}
res.writeHead(200,{"Content-Type":mime[path.extname(file)]||"application/octet-stream","X-Content-Type-Options":"nosniff"});fs.createReadStream(file).pipe(res)})}).listen(port,"0.0.0.0",()=>console.log("Listening on "+port));
