var node=null,group=null,info=null;try{var p=($environment&&$environment.params)||{};node=p.node||null;info=p.nodeInfo||null;group=p.policyGroup||null;}catch(e){}
var t0=Date.now();var o={url:"http://ip-api.com/json/?lang=zh-CN",timeout:10000};if(node)o.node=node;
$httpClient.get(o,function(e,r,d){var j=null;try{j=JSON.parse(d);}catch(x){}
if(e||!j){$done({title:"代理链路检测",content:"❌ 检测失败\n节点："+(node||"当前出口")});return;}
var L=["🔗 代理链路","节点："+(node||"当前出口")];if(group)L.push("策略组："+group);
if(info&&info.address)L.push("入口："+info.address+(info.port?":"+info.port:"")+(info.type?" ("+info.type+")":""));
L.push("⬇️","出口 IP："+j.query,"位置："+[j.country,j.regionName,j.city].filter(Boolean).join(" "),"运营商："+(j.isp||j.org||"-"),"耗时："+(Date.now()-t0)+"ms");
$done({title:"代理链路检测",content:L.join("\n")});});
