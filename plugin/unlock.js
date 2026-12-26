/* 节点解锁查询（Loon）长按节点运行：检测常用服务可达性 */
var node=null,group=null;
try{var p=($environment&&$environment.params)||{};node=p.node||(p.nodeInfo&&p.nodeInfo.name)||null;group=p.policyGroup||null;}catch(e){}
var tests=[["Netflix","https://www.netflix.com/title/80018499"],["Disney+","https://www.disneyplus.com/"],["YouTube","https://www.youtube.com/premium"],["TikTok","https://www.tiktok.com/"],["Spotify","https://open.spotify.com/"],["ChatGPT","https://chatgpt.com/"],["Claude","https://claude.ai/"],["Gemini","https://gemini.google.com/"]];
var out=[],i=0;
function next(){
 if(i>=tests.length){
  var ok=out.filter(function(x){return x[1];}).length;
  var lines=["节点："+(node||"当前出口"),group?"策略组："+group:null].concat(out.map(function(x){return (x[1]?"✅ ":"❌ ")+x[0]+(x[2]?"（"+x[2]+"）":"");})).filter(Boolean).join("\n");
  $done({title:"解锁 "+ok+"/"+tests.length,content:lines});return;
 }
 var t=tests[i++];
 var o={url:t[1],timeout:8000,headers:{"User-Agent":"Mozilla/5.0"}};if(node)o.node=node;
 $httpClient.get(o,function(e,r,d){
  var s=r&&r.status?r.status:0;
  out.push([t[0],!e&&s>0&&s<400,s||"超时"]);next();
 });
}
next();
