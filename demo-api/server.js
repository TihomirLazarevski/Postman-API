const http = require('node:http');
const products = [{id:1,name:'Hammer',price:12},{id:2,name:'Saw',price:20}];
function createServer(){return http.createServer(async(req,res)=>{
 const url=new URL(req.url,'http://localhost'); const path=url.pathname;
 const send=(status,data)=>{res.writeHead(status,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify(data));};
 let body={}; if(req.method==='POST'){let raw='';for await(const chunk of req){raw+=chunk;if(raw.length>16384)return send(413,{error:'too large'});}try{body=JSON.parse(raw);}catch{return send(400,{error:'invalid JSON'});}}
 if(path==='/health'&&req.method==='GET')return send(200,{status:'ok'});
 if(path==='/login'&&req.method==='POST')return body?.email==='qa@example.test'&&body?.password==='demo-password'?send(200,{token:'local-demo-token'}):send(401,{error:'invalid credentials'});
 if(path==='/products'&&req.method==='GET')return send(200,products.filter(x=>!url.searchParams.has('q')||x.name.toLowerCase().includes(url.searchParams.get('q').toLowerCase())));
 if(/^\/products\/\d+$/.test(path)&&req.method==='GET'){const x=products.find(x=>x.id===Number(path.split('/').pop()));return x?send(200,x):send(404,{error:'not found'});}
 if(path==='/orders'){if(req.headers.authorization!=='Bearer local-demo-token')return send(401,{error:'unauthorized'});if(req.method==='GET')return send(200,{orders:[]});if(req.method==='POST')return Number.isInteger(body?.quantity)&&body.quantity>0&&body.quantity<=10&&products.some(x=>x.id===body.productId)?send(201,{id:'demo-order',productId:body.productId,quantity:body.quantity}):send(422,{error:'invalid order'});return send(405,{error:'method not allowed'});}
 return send(404,{error:'not found'});
});} module.exports={createServer};if(require.main===module)createServer().listen(8766,'127.0.0.1',()=>console.log('Demo API http://127.0.0.1:8766'));
