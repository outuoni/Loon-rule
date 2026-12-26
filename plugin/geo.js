var node=null,info=null,group=null;
try{var p=($environment&&$environment.params)||{};node=p.node||null;info=p.nodeInfo||null;group=p.policyGroup||null;}catch(e){}
function flag(cc){if(!cc||cc.length!=2)return "";cc=cc.toUpperCase();if(cc=="TW")cc="CN";return String.fromCodePoint(127397+cc.charCodeAt(0),127397+cc.charCodeAt(1));}
function get(o,cb){o.timeout=o.timeout||10000;$httpClient.get(o,cb);}
function done(t,lines){$done({title:t,htmlMessage:'<p style="text-align:center;font-family:-apple-system;font-size:large">'+lines.join("<br>")+"</p>"});}

var o={url:"http://ip-api.com/json/?lang=zh-CN",timeout:10000};if(node)o.node=node;
get(o,function(e,r,d){var j=null;try{j=JSON.parse(d);}catch(x){}
 if(e||!j){done("地理位置查询",["🔴 查询超时"]);return;}
 done("地理位置查询",["远端 IP: "+j.query,"ASN: "+(j.as||"-"),"机构: "+(j.org||"-"),"ISP: "+(j.isp||"-"),"地区: "+j.countryCode+" ⟦"+flag(j.countryCode)+"⟧ "+(j.country||""),"城市: "+(j.city||"-"),"省份: "+(j.regionName||"-"),"时区: "+(j.timezone||"-"),"经度: "+j.lon,"纬度: "+j.lat,"<b>节点</b> ➟ "+(node||"当前出口")]);});
