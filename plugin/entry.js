/* 入口落地查询（Loon）长按节点运行：入口为节点服务器，落地为出口IP */
var node=null,group=null,info={};
try{var p=($environment&&$environment.params)||{};node=p.node||(p.nodeInfo&&p.nodeInfo.name)||null;group=p.policyGroup||null;info=p.nodeInfo||{};}catch(e){}
function get(u,cb,n){n=n||0;var o={url:u,timeout:10000};if(node)o.node=node;$httpClient.get(o,function(e,r,d){if((e||!d)&&n<2){get(u,cb,n+1);return;}cb(e,r,d);});}
var entry=info.server||info.host||info.address||info.hostname||"";
var type=info.type||info.protocol||"";
get("https://ipwho.is/",function(e,r,d){
 var k={};try{k=JSON.parse(d||"{}");}catch(x){}
 if(!k.ip){$done({title:"入口落地查询失败",content:String(e||"无响应")});return;}
 var lines=["节点："+(node||"当前出口"),group?"策略组："+group:null,
 type?"协议："+type:null,
 entry?"入口服务器："+entry:"入口服务器：未提供（订阅节点不显示）",
 "落地IP："+k.ip,
 "落地位置："+[k.country,k.region,k.city].filter(Boolean).join(" "),
 "落地ASN："+((k.connection&&k.connection.asn)||"")+" "+((k.connection&&(k.connection.org||k.connection.isp))||""),
 "时区："+((k.timezone&&k.timezone.id)||"")].filter(Boolean).join("\n");
 $done({title:"落地 · "+(k.country||"")+" "+(k.city||""),content:lines});
});
