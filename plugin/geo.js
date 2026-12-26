/* 地理位置查询（Loon）长按节点运行 */
var node=null,group=null;
try{var p=($environment&&$environment.params)||{};node=p.node||(p.nodeInfo&&p.nodeInfo.name)||null;group=p.policyGroup||null;}catch(e){}
function get(u,cb,n){n=n||0;var o={url:u,timeout:10000};if(node)o.node=node;$httpClient.get(o,function(e,r,d){if((e||!d)&&n<2){get(u,cb,n+1);return;}cb(e,r,d);});}
get("https://ipwho.is/",function(e,r,d){
 var k={};try{k=JSON.parse(d||"{}");}catch(x){}
 if(!k.ip){$done({title:"地理位置查询失败",content:String(e||"无响应")});return;}
 var lines=["节点："+(node||"当前出口"),group?"策略组："+group:null,
 "出口IP："+k.ip,"国家："+(k.country||"")+" "+(k.country_code||""),
 "地区："+[k.region,k.city].filter(Boolean).join(" "),
 "经纬度："+(k.latitude||"")+", "+(k.longitude||""),
 "时区："+((k.timezone&&k.timezone.id)||""),"ASN："+((k.connection&&k.connection.asn)||"")+" "+((k.connection&&(k.connection.org||k.connection.isp))||""),
 "运营商："+((k.connection&&(k.connection.org||k.connection.isp))||"")].filter(Boolean).join("\n");
 $done({title:"地理位置 · "+(k.country||"")+" "+(k.city||""),content:lines});
});
