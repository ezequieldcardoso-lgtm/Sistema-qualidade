_F_installCss(".oYLlHe{display:-moz-box;display:flex;-moz-box-flex:1;flex-grow:1;overflow:clip}sentinel{}");
this._s=this._s||{};(function(_){var window=this;
try{
_.XkB=_.w("Si45qc",[]);
}catch(e){_._DumpException(e)}
try{
_.Xyg=function(){return _.Il("center_col")};
}catch(e){_._DumpException(e)}
try{
var kYc,lYc,pYc,nYc,qYc,rYc,oYc,uYc,tYc,wYc,vYc,xYc,yYc;kYc=function(a){a=Number(a.trim().match(/^(\d+|\d+\.\d+)px$/)?.[1]);return isNaN(a)?null:a};lYc=function(a,b,c){return(1-a)*(1-a)*(1-a)*0+3*(1-a)*(1-a)*a*b+3*(1-a)*a*a*c+a*a*a};
pYc=function(a,b=1,c=!1){if(b!==0){var d=`::view-transition-group(${a})`,e=document.getAnimations().find(N=>N.effect?.pseudoElement===d);if(e){var f=e.effect,g=f.getKeyframes(),h=e.effect.getTiming().duration;if(g[1].width==="auto"){e.currentTime=h;var k=window.getComputedStyle(document.documentElement,d);var l=new DOMMatrix(k.transform);var p=kYc(k.width);k=kYc(k.height);e.currentTime=0}else l=new DOMMatrix(g[1].transform),p=kYc(g[1].width),k=kYc(g[1].height);if(p!==null&&k!==null){var q=kYc(g[0].width),
t=kYc(g[0].height);if(q!==null&&t!==null){var A=new DOMMatrix(g[0].transform),C=_.mYc(A);c&&(C=nYc(C,q,t,d));c=C.left;A=C.top;var J=C.lU,O=l.e;l=l.f;p=C.NQ*(b===4?1:q/p);q=b===3||b===2?J*t/k:p;a!=="sb"&&(A+t<0||l+k<0)&&e.cancel();f.setKeyframes([{transform:`translate(${c}px, ${A}px) scale(${p}, ${q})`,easing:g[0].easing,transformOrigin:"top left"},{transform:`translate(${O}px, ${l}px) scale(1, 1)`,easing:g[1].easing,transformOrigin:"top left"}]);b===2&&oYc({name:a,easing:g[0].easing,duration:h,Uze:p,
Vze:q})}}}}};_.mYc=function(a){return{left:a.e,top:a.f,NQ:a.a,lU:a.d}};nYc=function(a,b,c,d){try{const e=window.getComputedStyle(document.documentElement,d).transformOrigin,{Qtd:f,VJd:g}=qYc({transformOrigin:e,width:b,height:c,...a});if(isNaN(g)||isNaN(f))return a;a.left+=f;a.top+=g}catch(e){}return a};qYc=function({transformOrigin:a,width:b,height:c,NQ:d,lU:e}){a=rYc({transformOrigin:a,height:c,width:b});return a===null?{Qtd:0,VJd:0}:{Qtd:a.Rtd*(1-d),VJd:a.WJd*(1-e)}};
rYc=function({transformOrigin:a,height:b,width:c}){const d=a.match(/(-?\d+\.?\d*)px (-?\d+\.?\d*)px/);if(d){const [,e,f]=d;return{Rtd:Number(e),WJd:Number(f)}}if(a=a.match(/(-?\d+\.?\d*)% (-?\d+\.?\d*)%/)){const [,e,f]=a;return{Rtd:c*Number(e)/100,WJd:b*Number(f)/100}}return null};
oYc=function({name:a,easing:b,duration:c,Uze:d,Vze:e}){var f=`::view-transition-image-pair(${a})`;a:{var g=sYc[b.trim().toLowerCase()];if(g)var h=g;else{try{var k=b.match(/cubic-bezier\s*\(\s*([\d.-]+)\s*,\s*([\d.-]+)\s*,\s*([\d.-]+)\s*,\s*([\d.-]+)\s*\)/i);if(k){h=k.slice(1).map(Number);break a}}catch(l){}h=sYc.linear}}b=h;h=[];g=2*Math.round(c/16.666666);for(k=0;k<=g;k++){const l=k/g;h.push(`${((1/(lYc(l,b[1],b[3])*(1-e)+e)-1/e)/(1-1/e)).toFixed(4)} ${(100*lYc(l,b[0],b[2])).toFixed(4)}%`)}b=`linear(${h.join(",")})`;
document.documentElement.animate([{transformOrigin:"top left",transform:`scale(1, ${d/e})`},{transformOrigin:"top left",transform:"scale(1, 1)"}],{duration:c,easing:b,pseudoElement:f});a=`::view-transition-group(${a})`;f=window.getComputedStyle(document.documentElement,a).borderRadius;f=kYc(f);f!==null&&document.documentElement.animate([{borderRadius:`${f/d}px / ${f/e}px`},{borderRadius:`${f}px`}],{duration:c,easing:b,pseudoElement:a})};
uYc=function(a){return document.startViewTransition?document.startViewTransition(a):tYc(a)};tYc=function(a){a=Promise.resolve(a()).then(()=>{});return{ready:Promise.resolve(),updateCallbackDone:a,finished:a,skipTransition:()=>{}}};
wYc=function(a,b={}){const c=document.createElement("style");document.head.prepend(c);const d=b.groups??[];for(var e=0;e<d.length;e++){const f=d[e],g=`${"spa-vt-"}${e}`;f.viewTransitionName=g;f.element&&(f.element.style.viewTransitionName=g)}e=uYc(async()=>{try{_.x(await _.x(a()));for(const f of d)f.ZVa=f.w9b?f.w9b():f.element,f.element&&(f.element.style.viewTransitionName=""),f.ZVa.style.viewTransitionName=f.viewTransitionName}finally{_.x()}});e.ready.then(()=>{for(var f of d)f.ZVa.style.viewTransitionName=
"";if(f=b.keyframes)for(var g of f){f=c.sheet.insertRule(`@keyframes ${g.name} {}`);f=c.sheet.cssRules[f];for(const [h,k]of Object.entries(g.keyframes)){const l=k;f.appendRule(`${h} {}`);const p=f.cssRules[f.cssRules.length-1];for(const q in l)l.hasOwnProperty(q)&&(p.style[q]=l[q])}}for(g=0;g<d.length;g++)vYc(c,d[g]);vYc(c,b.root)},()=>{});e.finished.finally(()=>{for(const f of d)f.element&&(f.element.style.viewTransitionName=""),f.ZVa&&(f.ZVa.style.viewTransitionName="");c.remove()});return e};
vYc=function(a,b){if(b){var c=b.viewTransitionName??"root";xYc(a,c,"old",b.hWa);xYc(a,c,"new",b.new);xYc(a,c,"group",b.group);xYc(a,c,"image-pair",b.XUf);b.n4b&&pYc(c,b.n4b,b.U_d)}};xYc=function(a,b,c,d){d&&(d.animation&&(yYc(b,c,d.animation),d.styles=d.styles||{},d.styles.animation="none"),d.I7c?.forEach(e=>{yYc(b,c,e)}),d.styles&&_.zYc(a,`${"::view-transition"}-${c}(${b})`,d.styles))};yYc=function(a,b,c){document.documentElement.animate(c.keyframes,{...c.options,pseudoElement:`${"::view-transition"}-${b}(${a})`})};
_.zYc=function(a,b,c){b=a.sheet.insertRule(`${b} {}`);a=a.sheet.cssRules[b];for(const d in c)c.hasOwnProperty(d)&&(a.style[d]=c[d]);return a};_.BYc=function(a,b){if(_.AYc)return tYc(a);_.Of(document.body,"iGTUtd");a=wYc(a,b);a.finished.then(()=>{_.Of(document.body,"NJClW")});return a};_.AYc=!!(_.rh[60]&128);_.CYc=!!(_.rh[60]&256);var sYc={linear:[0,0,1,1],ease:[.25,.1,.25,1],"ease-in":[.42,0,1,1],"ease-out":[0,0,.58,1],"ease-in-out":[.42,0,.58,1]};_.DYc=!!document.startViewTransition;
}catch(e){_._DumpException(e)}
try{
_.r("Si45qc");
var N1D=function(a){if(a.oa){var b=_.Pl();a=a.oa.getBoundingClientRect();b.height<=a.bottom?window.scrollTo({top:window.scrollY+a.bottom-b.height+40,behavior:"auto"}):80>=a.top&&window.scrollTo({top:window.scrollY+a.top-80,behavior:"auto"})}},O1D=class extends _.jg{static Ta(){return{}}constructor(a){super(a.Oa);this.oa=null;this.Da=()=>{if(_.CYc){const b=[],c=this.getRoot().el().querySelectorAll('[jsname="dTDiAc"]');for(const d of c)b.push({element:d});_.BYc(()=>{this.Ba.classList.add("xKxVbb")},
{groups:b})}else this.Ba.classList.add("xKxVbb")};this.Ca=()=>{if(_.CYc){const b=[],c=this.getRoot().el().querySelectorAll('[jsname="dTDiAc"]');for(const d of c)b.push({element:d});_.BYc(()=>{this.Ba.classList.remove("xKxVbb")},{groups:b})}else this.Ba.classList.remove("xKxVbb");N1D(this)};this.Ea=b=>{const c=b.detail.id;b=b.detail.k;if(c==="mosaic"||c==="regis")c==="regis"?this.oa=this.container.children().filter(_.jo("jsname","yk2ZCc"))?.toArray()?.[0]??null:this.oa=b<this.Aa.length?this.Aa[b]:
this.oa,N1D(this)};this.Ba=_.Xyg();this.container=this.getRoot().Od(".jFk0f");a=this.Ya("BRTknd");this.um=a.isEmpty()?new _.ch([]):_.aPa(a,"GDPwke");this.um.setStyle("visibility","hidden");this.Aa=this.container.children().filter(_.io("ivg-i")).toArray();document.addEventListener("viewerOpened",this.Da);document.addEventListener("viewerClosed",this.Ca);document.addEventListener("viewerUpdated",this.Ea);this.addOnDisposeCallback(()=>{document.removeEventListener("viewerOpened",this.Da);document.removeEventListener("viewerClosed",
this.Ca);document.removeEventListener("viewerUpdated",this.Ea)})}Ja(a){const b=this.um.Od(".jFk0f"),c=!b.isEmpty();if(c){var d=this.container.children().last();d&&d.setStyle("flex-grow","10000");d=b.children();this.Aa=this.Aa.concat(d.filter(_.io("ivg-i")).toArray());const e=Math.min(10,d.size());for(let f=0;f<e;f++)d.eq(f).setStyle("flex-grow","10000");d.appendTo(this.container);this.notify("k7WJpc")}!a.data&&(a=this.container.children().last())&&(a.setStyle("visibility","visible"),a.setStyle("height",
"unset"),c&&a.setStyle("flex-grow","1"));b.remove()}};O1D.prototype.$wa$T13UJb=function(){return this.Ja};_.Er(_.XkB,O1D);
_.u();
}catch(e){_._DumpException(e)}
try{
_.r("IoGlCf");
_.sFc=new _.Je(_.bZa);
_.u();
}catch(e){_._DumpException(e)}
try{
_.gy=_.w("C8HsP",[_.bZa]);
}catch(e){_._DumpException(e)}
try{
_.uzb={dMf:0,eMf:5,nLf:7,NLf:10,eLf:9,ALf:11,bLf:13,XKf:14,fLf:15,HLf:16,cMf:17,QLf:18,ZKf:19,YKf:25,MLf:36,oLf:20,bMf:21,TLf:22,jLf:23,cLf:24,JLf:26,KLf:54,PLf:27,RLf:28,ULf:29,kLf:31,YLf:32,tLf:33,aMf:34,ILf:35,mLf:37,FLf:1E5,BLf:100001,CLf:100002,DLf:100003,GLf:100004,ELf:100005,XLf:30,SLf:38,gMf:39,lLf:40,OLf:41,gLf:42,xLf:43,yLf:59,vLf:44,rLf:45,sLf:46,TKf:47,hLf:48,ZLf:49,LLf:50,qLf:51,VLf:52,UKf:53,dLf:55,fMf:56,VKf:57,uLf:58,aLf:60,zLf:61,wLf:62,iLf:63,pLf:64,WLf:65,WKf:66};
}catch(e){_._DumpException(e)}
try{
_.r("C8HsP");
var tFc;_.hy=new Set;tFc=function(a,b){b.Ka()||(a=_.Bf(a.getRoot().el(),c=>c instanceof Element&&_.Se(c,"ved"),!0))&&(a=_.Re(a,"ved"))&&b.Aa(a)};_.iy=function(a,b){a.getRoot().el().setAttribute("data-vhid",b?.aV()??"");tFc(a,b);a.Ja.resolve(b);a.qOc(b)};_.jy=function(a,b,c){tFc(a,c);a.Aa.set(b,c);a.Da=!0};
_.uFc=function(a,b,c,d){b.event&&(b.event.preventDefault?.(),b.event.stopPropagation?.());c&&tFc(a,c);d=d?_.Re(d,"ved")??void 0:void 0;const e=a.Ca(b);b=b.wb?.el()?_.Se(b.wb?.el(),"hsr"):!1;a.trigger("aevozb",{DGe:c,interactionVed:d,interactionContext:e,oga:b})};
_.ky=class extends _.jg{static Ta(){return{service:{vHa:_.sFc}}}constructor(a){super(a.Oa);this.Aa=new Map;this.Da=!1;this.Ja=_.qe();this.vHa=a.service.vHa;this.trigger("k7WJpc")}Pa(a){a.data.element?_.jy(this,a.data.element,a.data.Xn):_.iy(this,a.data.Xn)}async Dy(){return await this.Ja.promise}Rc(a){if(this.Da){let b=a.targetElement.el();const c=this.getRoot().el();for(;b&&b!==c;){if(this.Aa.has(b))return _.uFc(this,a,this.Aa.get(b),b),!1;b=b.parentElement}c&&this.Aa.has(c)?_.uFc(this,a,this.Aa.get(c),
c):_.uFc(this,a)}else _.uFc(this,a);return!1}Ca(a){return(a=a.wb.el())?Number(_.Re(a,"ictx"))||void 0:void 0}qOc(a){(a=a.Ca()?.getViewerType())&&_.hy.has(a)&&this.vHa.qOc(a)}async rNa(a){this.trigger("vcOT6c",a)}Sa(){return!1}};_.ky.prototype.$wa$M5Scjd=function(){return this.Sa};_.ky.prototype.$wa$zYAnae=function(){return this.Ca};_.ky.prototype.$wa$h5M12e=function(){return this.Rc};_.ky.prototype.$wa$mKCalb=function(){return this.Dy};_.ky.prototype.$wa$kNqZ1c=function(){return this.Pa};
_.Er(_.gy,_.ky);
_.hy.add(10);_.hy.add(15);_.hy.add(16);_.hy.add(18);_.hy.add(19);_.hy.add(25);_.hy.add(36);_.hy.add(21);_.hy.add(22);_.hy.add(23);_.hy.add(24);_.hy.add(26);_.hy.add(27);_.hy.add(28);_.hy.add(29);_.hy.add(31);_.hy.add(40);_.hy.add(32);_.hy.add(33);_.hy.add(35);
_.u();
}catch(e){_._DumpException(e)}
try{
_.bGc=_.w("gOTY1",[_.fwa,_.bZa]);
}catch(e){_._DumpException(e)}
try{
var aGc;_.$Fc=class extends _.m{constructor(a){super(a)}};aGc=class extends _.m{constructor(a){super(a,9)}oa(){return _.z(this,4)}getCurrentUrl(){return _.z(this,5)}};_.ty=class extends _.m{constructor(a){super(a)}oa(){return _.Ih(this,_.$Fc,123)}Da(){return _.ri(this,124)}Ca(){return _.dg(this,_.dub,125,_.eg())}Aa(){return _.n(this,aGc,126)}};_.ty.prototype.ob="PFrTzf";
}catch(e){_._DumpException(e)}
try{
_.DFc=function(a){return _.Yh(a,_.Ct,1,_.BFc)};_.ry=function(a,b){return _.di(a,1,_.BFc,b)};_.EFc=function(a,b){return _.Tf(a,7,b)};_.FFc=_.Mb(_.qy);
}catch(e){_._DumpException(e)}
try{
_.r("gOTY1");
var cGc=function(a){const b=a.getRoot().el();a=[...b.querySelectorAll('[data-viewer-entrypoint]:not([data-nv="1"])')];return a.length===0?a:a.filter(c=>{for(c=c.parentElement;c!==null&&c!==b;){if(c.hasAttribute("data-viewer-group"))return!1;c=c.parentElement}return!0})},eGc=async function(a,b,c=null,d=null){try{const e=_.x(await _.x(Promise.all(b.map(k=>dGc(a,k))))),f=new Set,g=e.filter(k=>f.has(k.aV())?!1:(f.add(k.aV()),!0)),h=_.IFc(_.GFc(new _.sy,g),a.streamId);a.Xhc&&h.setQuery(a.Xhc);if(c&&d){const k=
b.indexOf(c);k>=0&&_.Oh(h,1,_.qy,k,d)}return h}finally{_.x()}},dGc=function(a,b){if(a.Ca.has(b))return a.Ca.get(b);const c=fGc(a,b);a.Ca.set(b,c);return c},fGc=async function(a,b){try{if(_.RFc)try{return _.x(await _.x(a.Tl.resolve(b,_.qy)))}catch(c){_.x()}return _.x(await _.x(a.xc(b,_.xo))).Dy()}finally{_.x()}},gGc=class extends _.jg{static Ta(){return{service:{Tl:_.cWa,vHa:_.sFc},Qf:{Oia:_.ty}}}constructor(a){super(a.Oa);this.Ca=new Map;this.oa=[];this.Ba=this.Aa=null;this.Da=Promise.resolve();this.Tl=
a.service.Tl;this.vHa=a.service.vHa;this.streamId=this.getData("id").Aa()??this.getData("vssid").Aa()??"global";this.Xhc=this.getData("q").Aa();this.Oia=a.Qf.Oia;_.RFc||this.An(this.initialize(),_.fo)}async initialize(){try{const a=cGc(this);_.x(await _.x(this.registerStream(a)))}finally{_.x()}}async ivb(a){try{const b=a.targetElement.el(),c=a.data.DGe??null,d=c?b:null;let e=void 0;if(_.RFc){const g=cGc(this);e=_.x(await _.x(eGc(this,g,d,c)))}else this.Aa===d&&this.Ba===c||_.x(await _.x(this.registerStream(this.oa,
d,c)));const f=c??_.x(await _.x(dGc(this,b)));_.x(await _.x(this.vHa.navigateToView({streamId:this.streamId,historyId:f.aV(),resultElement:b,zHb:_.Zsa(a)+_.Ao,FUc:_.ni(f,5),interactionVed:a.data.interactionVed,interactionContext:a.data.interactionContext,replace:!!a.data.oga,Oia:this.Oia??void 0,stream:e})))}finally{_.x()}}jGc(a){this.vHa.rNa(a.data)}async Ea(a){try{const b=a.targetElement.el();if(!_.RFc&&!this.oa.includes(b)){const c=cGc(this);_.x(await _.x(this.registerStream(c,this.Aa,this.Ba)))}}finally{_.x()}}async Ja(){try{if(!_.RFc){const a=
cGc(this);_.x(await _.x(this.registerStream(a,this.Aa,this.Ba)))}return!0}finally{_.x()}}async registerStream(a,b=null,c=null){try{const d=this.oa;this.oa=a;this.Aa=b;this.Ba=c;const e=this.Da,f=new _.eh;this.Da=f.promise;_.x(await _.x(e));const g=_.x(await _.x(eGc(this,a,b,c)));a.length>0&&d.length===0?_.x(await _.x(this.vHa.registerStream(this,g))):_.x(await _.x(this.vHa.cTe(this,g)));f.resolve()}finally{_.x()}}Ub(){_.RFc||this.vHa.knc(this,this.streamId)}};gGc.prototype.$wa$k4Iseb=function(){return this.Ub};
gGc.prototype.$wa$sCDZjb=function(){return this.Ja};gGc.prototype.$wa$beCLof=function(){return this.Ea};gGc.prototype.$wa$C6KsF=function(){return this.jGc};gGc.prototype.$wa$T2P31d=function(){return this.ivb};_.Er(_.bGc,gGc);
_.u();
}catch(e){_._DumpException(e)}
try{
_.YkB=_.w("sFFyCd",[]);
}catch(e){_._DumpException(e)}
try{
_.r("sFFyCd");
var P1D=class extends _.m{constructor(a){super(a)}};P1D.prototype.ob="JDto1e";_.Q1D=class extends _.gh{static Ta(){return{jsdata:{QHe:P1D}}}constructor(a){super();a=this.data=a.jsdata.QHe;var b=_.Ll("GMFBpe",this.Ba());b=b.length===1?_.Re(b[0],"incompleteRowData")||"0":"0";_.Tf(a,3,b)}};_.yr(_.YkB,_.Q1D);
_.u();
}catch(e){_._DumpException(e)}
try{
_.ZkB=_.w("XW992c",[_.YkB,_.Vk]);
}catch(e){_._DumpException(e)}
try{
_.r("XW992c");
var R1D=class extends _.jg{static Ta(){return{model:{Dyc:_.Q1D},service:{Vb:_.Nt}}}constructor(a){super(a.Oa);this.Dyc=a.model.Dyc;this.Vb=a.service.Vb;var b=this.Dyc.data;if(a=_.hg(document.body,document.body,"BRTknd")[0])b={dCe:_.ud(b,1),ELa:_.z(b,3)},_.Jf(a,"QEvNdb",b)}oa(){const a=this.Ha("xMkiWb"),b=this.Ha("qVH5fe"),c=this.Ya("R5j3Z").first();a.show();b.hide();c&&c.show();c?_.Mr(_.Mr(_.vCb(_.qp(this.Vb.oa(),b.el()),b.el()),a.el()),c.el()).log():_.Mr(_.vCb(_.qp(this.Vb.oa(),b.el()),b.el()),a.el()).log();
this.notify("XGRTMd")}};R1D.prototype.$wa$Dl4LN=function(){return this.oa};_.Er(_.ZkB,R1D);
_.u();
}catch(e){_._DumpException(e)}
try{
_.r("G6wU6e");
_.rtE=new _.Je(_.lZa);
_.u();
}catch(e){_._DumpException(e)}
try{
_.kF=class extends _.m{constructor(a){super(a,2)}Xw(){return _.dg(this,_.iF,1,_.eg())}};_.kF.prototype.ob="U9CFPc";_.QJd=[-2,{},_.F,_.NJd];
}catch(e){_._DumpException(e)}
try{
_.dP=class extends _.m{constructor(a){super(a)}xMb(){return _.yd(this,_.kF,2)}};_.dP.prototype.ob="X2sNs";
}catch(e){_._DumpException(e)}
try{
_.RJd=function(a,b){return _.Tf(a,1,b)};_.SJd=function(a,b){return _.Eb(a,_.iF,2,b)};_.TJd=_.Mb(_.iF);_.UJd=_.Mb(_.jF);_.lF=_.Fb(444383007,_.ly,_.jF);_.my[444383007]=_.PJd;new _.fh(_.iF);_.No.XZxcdf=function(a){return _.Oo(_.Po(a.oa()))};new _.fh(_.kF);_.No.U9CFPc=_.Mo;_.yq(_.kF,_.iF,function(a){return a.Xw()});var VJd=new _.fh(_.jF);VJd.Va=new _.fh(_.KJd);VJd.Za=_.lF;_.No.j0Opre=function(a){return _.Oo(_.Po(a.Hf()))};_.yq(_.jF,_.iF,function(a){a=a.getImage();return a!=null?[a]:[]});_.yq(_.jF,_.KJd,function(a){a=a.nCa();return a!=null?[a]:[]});_.No.IRVcEb=function(a){return _.Oo(_.Po(a.Hf()))};
}catch(e){_._DumpException(e)}
try{
_.gki=function(a){return(0,_.UJd)(a)?a.getId():(0,_.FFc)(a)?a.aV():a.getUniqueId()};
}catch(e){_._DumpException(e)}
try{
_.fki=_.w("Wn3aEc",[]);
}catch(e){_._DumpException(e)}
try{
_.r("Wn3aEc");
var hki;hki=function(a){return(0,_.TJd)(a)?a:(0,_.FFc)(a)&&(a=a.Da()?.Ce()?.getExtension(_.lF),!a)?null:a.getType()===1?a.getImage()??null:null};
_.iki=class extends _.gh{static Ta(){return{Qf:{joc:_.dP}}}constructor(a){super();this.oa=a.Qf.joc;this.Aa=_.qe();this.Ca=_.qe();this.results=new Map;a:{if(this.getData("vnora").Mb()){a=_.Ll("WA6vPb",this.Ba());if(a.length===1){a=Number(_.Re(a[0],"count"));break a}a=_.Ll("LgL7He",this.Ba());if(a.length===1){a=Number(_.Re(a[0],"count"));break a}}a=this.getData("count").yc(-1)}this.Da=a}Uba(){if(this.Da<0){const a=this.oa?_.n(this.oa,_.kF,2):null;return a?_.rf(a.Xw()):_.rf([])}return this.Aa.promise}Xw(){return this.Uba().then(a=>
a.map(hki).filter(b=>b!=null))}YEc(){return this.Ca.promise}Tfe(){return this.YEc().then(a=>{const b=new Map;for(const [c,d]of a){a=c;const e=hki(d);e&&b.set(a,e)}return b})}Wz(a,b){b&&_.gki(b)&&this.results.set(a,b);if(--this.Da===0){this.Aa.resolve(Array.from(this.results.entries()).sort((c,d)=>_.yFa(c[0],d[0])).map(c=>c[1]));a=new Map;for(const [c,d]of this.results.entries()){b=c;const e=d;e&&a.set(b,e)}this.Ca.resolve(a)}}};_.yr(_.fki,_.iki);
_.u();
}catch(e){_._DumpException(e)}
try{
_.ttE=!!(_.rh[36]&2);
}catch(e){_._DumpException(e)}
try{
_.knB=_.w("Um3BXb",[_.fki]);
}catch(e){_._DumpException(e)}
try{
_.hqh=!!(_.rh[25]>>21&1);_.iqh=!!(_.rh[25]>>23&1);_.jqh=!!(_.rh[25]>>24&1);
}catch(e){_._DumpException(e)}
try{
_.Zx=function(a,b=!1,c){var d=a.getRoot().el();_.Jf(d,"EormBc",new lEc(a,b,c))};_.mEc=function(a,b=!1,c=!1){a=a.getRoot().el();_.Jf(a,"EormBc",{logVisibility:b,Ye:c,YF:void 0})};var lEc=class{constructor(a,b,c){this.logVisibility=b;this.YF=c;this.Dfa=a}};
}catch(e){_._DumpException(e)}
try{
_.r("Um3BXb");
var wtE,utE,xtE;_.vtE=function({construct:a}){utE.push({construct:a})};wtE=_.Pb(_.jF);utE=[];
xtE=class extends _.jg{static Ta(){return{model:{o$:_.iki},Qf:{EUc:_.jF}}}constructor(a){super(a.Oa);this.oa=!this.getData("ni").Mb();this.Js=a.Qf.EUc;if((this.Ba=this.getData("au").Mb())&&this.Js){var b=(b=this.getRoot().closest(_.jo("jsname","uK8Ylc")).el())?_.Re(b,"ved"):null;const c=wtE(this.Js.serialize());b&&c&&c.jk()&&c.getImage()?.Ea(b);this.Js=c}a.model.o$.Wz(this.getRoot().el(),this.Js);_.Zx(this);(b=this.Js?.getImage())&&this.trigger("cEfxe",b?.getUniqueId());this.G1(a)}w3a(){return this.Js?.getImage()??
null}Ca(a){var b=a.targetElement.parent();a=_.Ml("srrRv",this.getRoot().el());b=_.Ir(this,b.eq(0),"YsWoif").el();_.Vu([new _.Rn(b,"show")],{triggerElement:b,userAction:9});_.Of(b,"BUYwVb");a==null&&_.nm(b,"display","inline-block")}Da(a){const b=a.targetElement;a=a.targetElement.parent();a=_.Ir(this,a.eq(0),"YsWoif").el();_.Vu([new _.Rn(a,"hide")],{triggerElement:b.eq(0).el(),userAction:9});_.nm(a,"display","none")}Rc(a){this.Js&&this.Js.getId()&&(a.event.preventDefault?.(),a.event.stopPropagation?.(),
this.trigger("PdWSXe",{Yx:a.event}),(a=this.Js?.getImage())&&this.trigger("Kc2lDe",a?.getUniqueId()))}Ff(){this.notify("BUYwVb")}uf(){this.oa||(_.Vu([new _.Rn(this.getRoot().el(),"show")]),this.oa=!0)}hidden(){}G1(a){for(const b of utE)b.construct(this,a)}Aa(){this.notify("BUYwVb");const a=!_.hqh;this.getRoot().setStyle("display",a?"inline-flex":"unset");this.getRoot().removeAttr("aria-hidden");this.uf()}};xtE.prototype.$wa$bNsLWe=function(){return this.Aa};xtE.prototype.$wa$L6cTce=function(){return this.hidden};
xtE.prototype.$wa$TSZdd=function(){return this.uf};xtE.prototype.$wa$AwdEqd=function(){return this.Ff};xtE.prototype.$wa$h5M12e=function(){return this.Rc};xtE.prototype.$wa$XEuVS=function(){return this.Da};xtE.prototype.$wa$RrAr1=function(){return this.Ca};xtE.prototype.$wa$TsqBdc=function(){return this.w3a};_.Er(_.knB,xtE);
var ytE=function(a,b,c,d){const e=a.Ya("tdeeNb");e.isEmpty()||(d=new _.Fn(_.fl(d.url)),c=d.get("imgrc")===c&&!d.get("imgdii")||d.get("vhid")===c,c||(a=a.getRoot(),e.hasClass("srrRv")&&(d=e.prev(),b.Owe(a,d))),e.toggleClass("srrRv",c))},AtE=function(a,b){if(!a.closest(g=>ztE.some(h=>g.classList.contains(h))).isEmpty()){var c=a.el().getBoundingClientRect();a=a.parent();a.hasClass("dECn0b")&&(a=a.closest(".T62xob"));var d=a.el().getBoundingClientRect();a=c.top===d.top;var e=Math.abs(d.bottom-c.bottom)<
8,f=Math.abs(d.left-c.left)<8;c=Math.abs(d.right-c.right)<8;b.toggleClass("Xn9Tkc",a&&f);b.toggleClass("oGwWse",a&&c);b.toggleClass("y0jvId",e&&c);b.toggleClass("lM9tvf",e&&f)}},ztE=["DhGrzc","l5X1Ye","o6uAG","OXEsB","T62xob"];
_.vtE({construct(a){const b=a.getData("docid").Aa();b&&(_.ttE?(document.addEventListener("viewerUpdated",f=>{f=f.detail.vhid.replace("e-","")===b;a.Ya("tdeeNb").toggleClass("srrRv",f)}),document.addEventListener("viewerClosed",()=>{a.Ya("tdeeNb").toggleClass("srrRv",!1)})):_.lg(a,{service:{NHc:_.cP,focus:_.rtE}}).then(f=>{const g=f.service.focus;f=f.service.NHc;f.addListener(h=>{ytE(a,g,b,h)});ytE(a,g,b,f.getState())},f=>void _.Rd(f)));const c=a.getRoot();_.Ef(c.el(),"qWWJ8e",()=>{AtE(c,a.Ya("tdeeNb"))});
AtE(c,a.Ya("tdeeNb"));let d=null;const e=a.Ya("qQjpJ").el();e&&(e.addEventListener("mouseenter",()=>{d===null&&(d=(0,_.Wn)(()=>{c.toggleClass("dB3j8",!0);d=null},50))}),e.addEventListener("mouseleave",()=>{d&&((0,_.Xn)(d),d=null);c.toggleClass("dB3j8",!1)}))}});
_.u();
}catch(e){_._DumpException(e)}
try{
_.iCg=function(a){return _.Gg(a,1,2)};_.jCg=function(a){return _.Gg(a,2,2)};_.kCg=function(a,b){return _.Gg(a,3,b)};
}catch(e){_._DumpException(e)}
try{
var gCg=class extends _.m{constructor(a){super(a)}oa(){return _.y(this,1)}Ojd(){return _.Kg(this,1)}};gCg.prototype.ob="LMXOyf";_.hCg=_.Fb(2009,_.iF,gCg);_.DJd[2009]=[0,_.D];
}catch(e){_._DumpException(e)}
try{
_.wKd=function(a,b){return _.ih(a,2,b)};_.xKd=function(a,b){return _.ih(a,3,b)};_.yKd=function(a,b){return _.Tf(a,2,b)};var zKd=[0,_.E,_.D];var AKd=[0,_.E,_.vk,_.B,_.E];var BKd=class extends _.m{constructor(a){super(a)}};BKd.prototype.ob="IV0Wqf";var CKd=[0,_.E,-1];_.DKd=function(a,b){return _.Tf(a,3,b)};_.EKd=function(a,b){return _.Tf(a,4,b)};_.FKd=function(a,b){return _.Tf(a,13,b)};_.GKd=function(a,b){return _.Tf(a,18,b)};
_.HKd=class extends _.m{constructor(a){super(a,37)}S8b(){return _.ni(this,1)}oa(){return _.z(this,2)}Aa(){return _.ni(this,2)}kI(){return _.z(this,3)}U4(){return _.ni(this,3)}gE(){return _.z(this,4)}Jwa(){return _.ni(this,4)}hf(){return _.z(this,5)}bu(){return _.Ej(this,5)}Ca(){return _.z(this,8)}Ea(){return _.Kg(this,36)}Ka(){return _.y(this,10)}Wu(){return _.z(this,11)}hdb(){return _.ni(this,11)}LM(){return _.z(this,13)}lTa(){return _.ni(this,13)}Cdb(){return _.z(this,18)}VDc(){return _.ni(this,
18)}cge(){return _.Kg(this,28)}Da(){return _.z(this,29)}Vk(){return _.z(this,31)}Ma(){return _.ni(this,31)}Qub(){return _.n(this,BKd,32)}See(){return _.ni(this,34)}};_.HKd.prototype.ob="onFC6b";_.mF=_.Fb(2003,_.iF,_.HKd);_.DJd[2003]=[-37,{},_.E,-4,_.D,1,_.E,1,_.D,_.E,_.D,_.E,4,_.E,AKd,1,zKd,1,_.D,1,_.D,2,_.D,_.E,1,_.E,CKd,1,_.E,_.to,_.D];
}catch(e){_._DumpException(e)}
try{
_.r("cNgdQc");
var lCg;
_.mCg=function(a){if(a){var b=a.getImage(),c=b?.getExtension(_.mF)?.kI();c&&_.el(c)?.match(/\.gstatic\.com$/)&&_.OCa(c)==="/licensed-image"&&b?.Aa(18);switch(b?.Ka()){case 16:c=a.Aa;var d=new _.FJd;d=_.Ig(d,5,!0);d=_.Gg(d,6,2);c=c.call(a,d);d=c.oa;var e=lCg();e=_.Ig(e,5,!0);d.call(c,e);break;case 9:case 19:a.oa(lCg());break;case 18:c=a.oa;d=new _.EJd;d=_.Gg(d,4,2);c.call(a,_.jCg(_.iCg(d)));break;case 20:a.oa(_.iCg(_.jCg(new _.EJd)))}c=b?.Sa()??!1;d=b?.Ca()===18;!c&&!d&&b?.xf(_.hCg)?.Ojd()!==!0||_.kCg(a.Da(),
2)}};_.nCg=function(a){a&&(a.Ba(_.mF,a.xf(_.mF)||new _.HKd),a=a.getExtension(_.mF),a.LM()||_.FKd(a,a.Cdb()||_.el(a.kI()||"")))};lCg=function(){var a=_.kCg(_.jCg(new _.EJd),2);a=_.Gg(a,4,2);a=_.Gg(a,7,2);return _.Gg(a,8,2)};
_.u();
}catch(e){_._DumpException(e)}
try{
_.r("K02r3e");

_.u();
}catch(e){_._DumpException(e)}
try{
_.k9q=_.w("qKrDxc",[_.$q,_.Jq,_.Vq,_.Vk,_.gy]);
}catch(e){_._DumpException(e)}
try{
var Gli;_.Hli=function(a,b,c,d,e){var f=a?.Ma()||"";if(!f&&(a=a.Da()?.Ce()?.xf(_.lF)?.getImage())){f=a;var g=(0,_.UJd)(f)?f.getImage():f;a=(f=g.xf(_.mF))&&_.Vf(f,2);const k=f&&_.Vf(f,3),l=_.Vf(g,2);var h=g.gJ();g=h?_.AJd(h):"";const p=h?_.CJd(h):"";h=h?_.BJd(h):"";if(!a||!k||!l)throw Error("ip");b=new Map([["q",b],["imgurl",g],["imgrefurl",k],["docid",a],["tbnid",l],["vet",1],["w",p],["h",h],["hcb","2"]]);f.Ka()&&b.set("itg",1);c&&(b.set("ved",c),d&&b.set("ictx",d),e&&b.set("vet",e));f=_.pc(Gli,b)}return f};
Gli=(0,_.oc)`/imgres`;
}catch(e){_._DumpException(e)}
try{
_.gMc=function(a){return _.n(a,_.At,4)};
}catch(e){_._DumpException(e)}
try{
_.eA=function(a,b){return _.jh(a,1,_.ny,b)};_.fA=function(a,b){return _.Eb(a,_.ly,1,b)};
}catch(e){_._DumpException(e)}
try{
_.r("qKrDxc");
var l9q=function(a){var b=(new _.Ct).Lq(7);const c=a.getId(),d=new _.ny;d.oa().Ba(_.lF,a);b=_.py(_.ry(new _.qy,b).oa(c),d);_.mCg(a);_.nCg(a.getImage());return b};var m9q=async function(a,b,c){try{const g=_.x(await _.x(a.Dy())),h=_.z(g,5);var d=a.Ca(c),e=(c=h)&&_.KSa(h)||void 0;const k=_.Hli(g,_.Hn(new _.Bn(a.Aj.getCurrentUrl()),"q")||"",c,d,e);if(k){var f=_.cc(k.toString());f&&_.Gc(b,f)}}finally{_.x()}},n9q=class extends _.ky{static Ta(){return{jsdata:{Js:_.jF},service:{history:_.cP,navigation:_.wy,focus:_.Av,Gc:_.Nt}}}constructor(a){super(a.Oa);this.Ea=!1;this.Ba=b=>{const c=this.getRoot();if(c.el()){var d=this.getData("docid").Aa();c.toggleClass("loWRed",
d!==null&&b.detail.vhid===d)}};this.oa=()=>{const b=this.getRoot();b.el()&&b.hasClass("loWRed")&&(b.removeClass("loWRed"),_.vv(this.Of,b,{preventScroll:!0}))};_.iy(this,l9q(a.jsdata.Js));this.Aj=a.service.history;this.uc=a.service.navigation;this.Of=a.service.focus;this.Vb=a.service.Gc;this.logger=null;_.Iv&&(document.addEventListener("viewerUpdated",this.Ba),document.addEventListener("viewerClosed",this.oa),this.addOnDisposeCallback(()=>{document.removeEventListener("viewerUpdated",this.Ba);document.removeEventListener("viewerClosed",
this.oa)}))}Ka(a){if(this.Ea)return!0;let b=a.targetElement.el();for(let c=0;c<10&&b;c++,b=b.parentElement)if(b?.tagName==="A"){m9q(this,b,a);this.Ea=!0;break}return!0}Rc(a){this.trigger("yu1Hm");return super.Rc(a)}Na(a){this.Rc(a);return null}Ma(a){a=a.targetElement.el();if(!a)return null;var b=a.getAttribute("href");if(!b)return null;b=_.cc(b);if(!b)return null;this.uc.navigateTo(b);this.Vb.logEvent({Ee:_.Cg(a)});return null}};n9q.prototype.$wa$WZxsNc=function(){return this.Ma};
n9q.prototype.$wa$Esn7Cd=function(){return this.Na};n9q.prototype.$wa$h5M12e=function(){return this.Rc};n9q.prototype.$wa$UI3Kjd=function(){return this.Ka};_.Er(_.k9q,n9q);
_.u();
}catch(e){_._DumpException(e)}
try{
_.lnB=_.w("N8Q1ib",[]);
}catch(e){_._DumpException(e)}
try{
_.r("N8Q1ib");
var fuE=class extends _.jg{constructor(a){super(a.Oa)}Rc(a){a.event.stopPropagation?.()}};fuE.prototype.$wa$h5M12e=function(){return this.Rc};_.Er(_.lnB,fuE);
_.u();
}catch(e){_._DumpException(e)}
})(this._s);
// Google Inc.
