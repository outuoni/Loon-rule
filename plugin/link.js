/* 代理链路检测（Loon）长按节点运行：节点 -> 出口 -> 位置，自有实现 */
var node=null,group=null,info=null;
try{var p=($environment&&$environment.params)||{};node=p.node||(p.nodeInfo&&p.nodeInfo.name)||null;info=p.nodeInfo||null;group=p.policyGroup||null;}catch(e){}
var t0=Date.now();
var o={url:"https://ipwho.is/",timeout:10000};if(node)o.node=node;
$httpClient.get(o,function(e,r,d){
 var ms=Date.now()-t0,j=null;try{j=JSON.parse(d);}catch(x){}
 if(e||!j||!j.ip){$done({title:"代理链路检测",content:"❌ 检测失败\n节点："+(node||"当前出口")+"\n"+(e||"无响应")});return;}
 var lines=["🔗 代理链路","节点："+(node||"当前出口")];
 if(group)lines.push("策略组："+group);
 if(info&&(info.server||info.host))lines.push("入口："+(info.server||info.host));
 lines.push("⬇️","出口 IP："+j.ip,"位置："+[j.country,j.region,j.city].filter(Boolean).join(" "),"运营商："+((j.connection&&(j.connection.org||j.connection.isp))||"-"),"耗时："+ms+"ms");
 $done({title:"代理链路检测",content:lines.join("\n")});
});
