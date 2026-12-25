/*
纯净度检测（Loon）
长按节点运行，检测该节点纯净值
纯净值 = 100 - IPPure 风险系数，越高越干净
*/
var node=null,group=null;
try{var p=($environment&&$environment.params)||{};node=p.node||(p.nodeInfo&&p.nodeInfo.name)||null;group=p.policyGroup||null;}catch(e){}
function get(url,cb){var o={url:url,timeout:10000};if(node)o.node=node;$httpClient.get(o,cb);}
get("https://my.ippure.com/v1/info",function(e,r,d){
  if(e||!d){$notification.post("纯净度检测","失败",String(e||"无响应"));$done();return;}
  var j;try{j=JSON.parse(d);}catch(x){$notification.post("纯净度检测","解析失败",String(x));$done();return;}
  get("https://ipapi.co/json/",function(e2,r2,d2){
    var k={};try{k=JSON.parse(d2||"{}");}catch(x){}
    var pure=100-(j.fraudScore||0);
    var grade=pure>=90?"极纯净":pure>=70?"较纯净":pure>=50?"一般":pure>=30?"较脏":"很脏";
    var lines=[
      "节点："+(node||"当前出口"),
      group?"策略组："+group:null,
      "纯净值："+pure+"（"+grade+"） 风险："+j.fraudScore,
      "出口IP："+(j.ip||k.ip||""),
      "位置："+[j.city||k.city,j.region||k.region,j.country||k.country_name].filter(Boolean).join(" "),
      "时区："+(k.timezone||""),
      "ASN：AS"+(j.asn||k.asn||"")+" "+(j.asOrganization||k.org||""),
      "ISP："+(k.org||j.asOrganization||"")
    ].filter(Boolean).join("\n");
    $notification.post("纯净值 "+pure+" · "+grade,(node||"当前出口"),lines);
    $done();
  });
});
