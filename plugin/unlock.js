var node=null,info=null,group=null;
try{var p=($environment&&$environment.params)||{};node=p.node||null;info=p.nodeInfo||null;group=p.policyGroup||null;}catch(e){}
function flag(cc){if(!cc||cc.length!=2)return "";cc=cc.toUpperCase();if(cc=="TW")cc="CN";return String.fromCodePoint(127397+cc.charCodeAt(0),127397+cc.charCodeAt(1));}
function get(o,cb){o.timeout=o.timeout||10000;$httpClient.get(o,cb);}
function done(t,lines){$done({title:t,htmlMessage:'<p style="text-align:center;font-family:-apple-system;font-size:large">'+lines.join("<br>")+"</p>"});}

var res={},pending=8;
function fin(){if(--pending>0)return;
 var order=["Dazn","Discovery+","Paramount+","Disney+","Netflix","ChatGPT","YouTube","Google"];
 done("节点解锁查询",order.map(function(k){return "<b>"+k+":</b> "+(res[k]||"检测失败 ❗️");}).concat(["<b>节点</b> ➟ "+(node||"当前出口")]));}
function req(o,cb){if(node)o.node=node;o.timeout=o.timeout||6000;o.headers=o.headers||{"User-Agent":"Mozilla/5.0"};if(o.body){$httpClient.post(o,cb);}else{$httpClient.get(o,cb);}}
req({url:"https://www.netflix.com/title/81280792"},function(e,r,d){var s=r&&r.status;
 if(s==403)res["Netflix"]="未支持 🚫";else if(s==404)res["Netflix"]="支持自制剧集 ⚠️";
 else if(s==200){var u=(r.headers&&(r.headers["X-Originating-URL"]||r.headers["x-originating-url"]))||"";var rg=u.split("/")[3];rg=rg?rg.split("-")[0]:"";if(rg=="title"||!rg)rg="US";res["Netflix"]="完整支持 ➟ ⟦"+flag(rg)+"⟧ 🎉";}
 fin();});
req({url:"https://disney.api.edge.bamgrid.com/graph/v1/device/graphql",headers:{"Authorization":"ZGlzbmV5JmJyb3dzZXImMS4wLjA.Cu56AgSfBTDag5NiRA81oLHkDZfu5L3CKadnefEAY84","Content-Type":"application/json","User-Agent":"UA"},body:JSON.stringify({query:"mutation registerDevice($input: RegisterDeviceInput!) { registerDevice(registerDevice: $input) { grant { grantType assertion } } }",variables:{input:{applicationRuntime:"chrome",attributes:{browserName:"chrome",browserVersion:"94.0.4606",manufacturer:"microsoft",model:null,operatingSystem:"windows",operatingSystemVersion:"10.0",osDeviceIds:[]},deviceFamily:"browser",deviceLanguage:"en",deviceProfile:"windows"}}})},function(e,r,d){try{var s=JSON.parse(d).extensions.sdk.session;res["Disney+"]=s.inSupportedLocation?("支持 ➟ ⟦"+flag(s.location.countryCode)+"⟧ 🎉"):("即将登陆 ➟ ⟦"+flag(s.location.countryCode)+"⟧ ⚠️");}catch(x){res["Disney+"]="未支持 🚫";}fin();});
req({url:"https://www.youtube.com/premium",timeout:10000},function(e,r,d){if(e||!d){fin();return;}
 if(d.indexOf("Premium is not available in your country")!=-1)res["YouTube","Google"]="未支持 🚫";
 else{var m=d.match(/"GL":"(.*?)"/);res["YouTube","Google"]="支持 ➟ ⟦"+flag(m?m[1]:"US")+"⟧ 🎉";}fin();});
req({url:"https://startup.core.indazn.com/misl/v5/Startup",headers:{"Content-Type":"application/json","User-Agent":"Mozilla/5.0"},body:'{"LandingPageKey":"generic","Platform":"web","PlatformAttributes":{},"Manufacturer":"","PromoCode":"","Version":"2"}'},function(e,r,d){var m=d&&d.match(/"GeolocatedCountry":"(.*?)"/);res["Dazn"]=m?("支持 ➟ ⟦"+flag(m[1])+"⟧ 🎉"):"未支持 🚫";fin();});
req({url:"https://www.paramountplus.com/"},function(e,r,d){res["Paramount+"]=(r&&r.status==200)?"支持 🎉":(r&&r.status==302?"未支持 🚫":"检测失败 ❗️");fin();});
req({url:"https://us1-prod-direct.discoveryplus.com/token?deviceId=d1a4a5d25212400d1e6985984604d740&realm=go&shortlived=true"},function(e,r,d){try{var t=JSON.parse(d).data.attributes.token;
 req({url:"https://us1-prod-direct.discoveryplus.com/users/me",headers:{"User-Agent":"Mozilla/5.0","Cookie":"st="+t}},function(e2,r2,d2){try{res["Discovery+"]=JSON.parse(d2).data.attributes.currentLocationTerritory=="us"?"支持 🎉":"未支持 🚫";}catch(x){}fin();});
 }catch(x){fin();}});
var o={url:"https://chat.openai.com/cdn-cgi/trace",timeout:6000};if(node)o.node=node;
get(o,function(e,r,d){var m=d&&d.match(/loc=(\w+)/);var sup="T1 XX AL DZ AD AO AG AR AM AU AT AZ BS BD BB BE BZ BJ BT BA BW BR BG BF CV CA CL CO KM CR HR CY DK DJ DM DO EC SV EE FJ FI FR GA GM GE DE GH GR GD GT GN GW GY HT HN HU IS IN ID IQ IE IL IT JM JP JO KZ KE KI KW KG LV LB LS LR LI LT LU MG MW MY MV ML MT MH MR MU MX MC MN ME MA MZ MM NA NR NP NL NZ NI NE NG MK NO OM PK PW PA PG PE PH PL PT QA RO RW KN LC VC WS SM ST SN RS SC SL SG SK SI SB ZA ES LK SR SE CH TH TG TO TT TN TR TV UG AE US UY VU ZM BO BN CG CZ VA FM MD PS KR TW TZ TL GB".split(" ");
 res["ChatGPT"]=(m&&sup.indexOf(m[1])!=-1)?("支持 ➟ ⟦"+flag(m[1])+"⟧ 🎉"):"未支持 🚫";fin();});

req({url:"https://www.google.com/maps/timeline"},function(e,r,d){res["Google"]=(r&&r.status==400)?"已被送中 ⚠️":"未被送中 🎉";fin();});
