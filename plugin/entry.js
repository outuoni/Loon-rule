var node=null,info=null,group=null;
try{var p=($environment&&$environment.params)||{};node=p.node||null;info=p.nodeInfo||null;group=p.policyGroup||null;}catch(e){}
function flag(cc){if(!cc||cc.length!=2)return "";cc=cc.toUpperCase();if(cc=="TW")cc="CN";return String.fromCodePoint(127397+cc.charCodeAt(0),127397+cc.charCodeAt(1));}
function get(o,cb){o.timeout=o.timeout||10000;$httpClient.get(o,cb);}
function done(t,lines){$done({title:t,htmlMessage:'<p style="text-align:center;font-family:-apple-system;font-size:large">'+lines.join("<br>")+"</p>"});}

// 入口落地：入口 address + 落地出口 + 国内直连
var out={};
function ipapi(ip,viaNode,cb){var o={url:"http://ip-api.com/json/"+(ip?encodeURIComponent(ip):"")+"?lang=zh-CN",timeout:8000};if(viaNode&&node)o.node=node;get(o,function(e,r,d){var j=null;try{j=JSON.parse(d);}catch(x){}cb(j);});}
var tasks=3;
function fin(){if(--tasks>0)return;
 var L=["<b>节点</b> ➟ "+(node||"当前出口")];if(info){if(info.type)L.push("协议: "+info.type+(info.tls?" TLS":""));if(info.port)L.push("端口: "+info.port);}try{if(typeof $network!=="undefined"){if($network.wifi&&$network.wifi.ssid)L.push("SSID: "+$network.wifi.ssid);if($network.v4&&$network.v4.primaryAddress)L.push("LAN: "+$network.v4.primaryAddress);}}catch(e){}
 if(out.entry)L.push("入口: "+out.entry+(out.entryInfo?" "+flag(out.entryInfo.countryCode)+" "+[out.entryInfo.country,out.entryInfo.regionName,out.entryInfo.city].filter(Boolean).join(" "):""));
 if(out.land)L.push("落地 IP: "+out.land.query+" "+flag(out.land.countryCode)+" "+[out.land.country,out.land.regionName,out.land.city].filter(Boolean).join(" "),"运营商: "+(out.land.isp||out.land.org||"-"));
 if(out.cn)L.push("国内 IP: "+out.cn.query+" "+flag(out.cn.countryCode)+" "+[out.cn.country,out.cn.regionName,out.cn.city].filter(Boolean).join(" "));
 done("入口落地查询",L);}
var addr=info&&info.address;
out.entry=addr||null;
if(addr){ipapi(addr,false,function(j){out.entryInfo=j;fin();});}else{tasks--; }
ipapi(null,true,function(j){out.land=j;fin();});
ipapi(null,false,function(j){out.cn=j;fin();});
