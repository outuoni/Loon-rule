var node=null,group=null,info=null;try{var p=($environment&&$environment.params)||{};node=p.node||null;info=p.nodeInfo||null;group=p.policyGroup||null;}catch(e){}
function flag(cc){if(!cc||cc.length!=2)return "";cc=cc.toUpperCase();if(cc=="TW")cc="CN";return String.fromCodePoint(127397+cc.charCodeAt(0),127397+cc.charCodeAt(1));}
function ipapi(ip,via,cb){var o={url:"http://ip-api.com/json/"+(ip?encodeURIComponent(ip):"")+"?lang=zh-CN",timeout:8000};if(via&&node)o.node=node;$httpClient.get(o,function(e,r,d){var j=null;try{j=JSON.parse(d);}catch(x){}cb(j);});}
var out=null,inn=null,tasks=2,t0=Date.now();
function fin(){if(--tasks>0)return;
 if(!out){$done({title:"代理链路检测",content:"❌ 检测失败\n节点："+(node||"当前出口")});return;}
 var kind="直连代理";
 if(inn&&inn.countryCode&&out.countryCode){
  if(inn.countryCode=="CN"&&out.countryCode=="CN")kind="国内代理";
  else if(inn.countryCode=="CN"&&out.countryCode!="CN")kind=/IEPL/i.test(node||"")?"IEPL专线":(/IPLC/i.test(node||"")?"IPLC专线":(/专线/.test(node||"")?"内网专线":"中转代理"));
  else if(inn.countryCode!="CN"&&out.countryCode=="CN")kind="回国代理";
 }
 var L=["🔗 代理链路","类型："+kind,"节点："+(node||"当前出口")];
 if(group)L.push("策略组："+group);
 if(info&&info.address)L.push("入口："+info.address+(info.port?":"+info.port:"")+(info.type?" ("+info.type+")":""));
 if(inn)L.push("入口位置："+flag(inn.countryCode)+" "+[inn.country,inn.regionName,inn.city].filter(Boolean).join(" ")+" "+inn.query);
 L.push("⬇️","出口 IP："+out.query,"出口位置："+flag(out.countryCode)+" "+[out.country,out.regionName,out.city].filter(Boolean).join(" "),"运营商："+(out.isp||out.org||"-"),"耗时："+(Date.now()-t0)+"ms");
 $done({title:"代理链路检测",content:L.join("\n")});}
ipapi(null,true,function(j){out=j;fin();});
if(info&&info.address)ipapi(info.address,false,function(j){inn=j;fin();});else tasks--;
