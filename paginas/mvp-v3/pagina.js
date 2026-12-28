var gpages_cfg={"zoom":{"enabled":1},"fb":{"enabled":0,"pixel":"","event":"Empty","event_custom":"","event_access":"PageView","event_access_custom":"","event_value":"0","event_currency":""},"ga":{"enabled":0,"id":""},"gtm":{"enabled":1,"id":"GTM-M7L95FK"},"lgpd":{"enabled":0,"type":2,"color":"ffffff","text":"Usamos cookies para personalizar conteúdos e melhorar a sua experiência.","policy_url":""}};
var gpages_scripts_ativos={"funcionamento":[function(){
if(!window.getCrawler()){
(function(){function f(){var l=document.querySelectorAll('.up-flutua-mvp'),achou=false;for(var i=0;i<l.length;i++){var e=l[i].closest('.element')||l[i].parentElement,vis=e&&getComputedStyle(e).display!=='none'&&getComputedStyle(e.closest('.block')||e).display!=='none';if(vis&&!achou){achou=true;l[i].style.display='flex';}else l[i].style.display='none';}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',f);else f();window.addEventListener('resize',f);})();
}
},function(){
if(!window.getCrawler()){

(function () {
  var incoming = new URLSearchParams(window.location.search);
  var keep = ['src','sck','utm_source','utm_medium','utm_campaign','utm_content','utm_term'];
  function decorate() {
    document.querySelectorAll('a[href*="pay.hotmart.com"]').forEach(function (a) {
      try {
        var u = new URL(a.href);
        keep.forEach(function (k) { var v = incoming.get(k); if (v) u.searchParams.set(k, v); });
        a.href = u.toString();
      } catch (e) {}
    });
  }
  decorate();
  document.addEventListener('click', decorate, true);
})();

}
}]};
function gpages_zoom_livre(){var z=gpages_cfg.zoom;return !!(z&&z.enabled);}
function gpages_viewport_padrao(){return gpages_zoom_livre()?'width=device-width, initial-scale=1':'width=device-width, initial-scale=1, maximum-scale=1, minimum-scale=1, user-scalable=no, shrink-to-fit=no';}
function gpages_viewport_zoom(t,p){return gpages_zoom_livre()?('width='+t+', initial-scale=1, maximum-scale='+(p/100)+', minimum-scale='+(p/100)):('width='+t+', initial-scale='+(p/100)+', maximum-scale='+(p/100)+', minimum-scale='+(p/100)+', user-scalable=no, shrink-to-fit=no');}
function gpages_consent_install(blocked,cookieDomain){
var l=gpages_cfg.lgpd||{};
GreatConsent.install({'enabled':l.enabled,'type':l.type,'color':String(l.color==null?'':l.color),'text':String(l.text==null?'':l.text),'policyUrl':String(l.policy_url==null?'':l.policy_url),'cookieDomain':cookieDomain,'blocked':blocked,'statistics':gpages_scripts_ativos.estatisticas||[],'marketing':gpages_scripts_ativos.marketing||[]});
}
 
 
 (function(){'use strict';var e={"class":"className",contenteditable:"contentEditable","for":"htmlFor",readonly:"readOnly",maxlength:"maxLength",tabindex:"tabIndex",colspan:"colSpan",rowspan:"rowSpan",usemap:"useMap"};function aa(a,b){try{return a(b)}catch(c){return b}}var k=document,m=window,ba=k.documentElement,n=k.createElement.bind(k),ca=n("div"),p=n("table"),da=n("tbody"),ea=n("tr"),q=Array.isArray,r=Array.prototype,fa=r.concat,t=r.filter,ha=r.indexOf,ia=r.map,ja=r.push,ka=r.slice,u=r.some,la=r.splice,ma=/^#(?:[\w-]|\\.|[^\x00-\xa0])*$/,na=/^\.(?:[\w-]|\\.|[^\x00-\xa0])*$/,oa=/<.+>/,pa=/^\w+$/;function v(a,b){return a&&(w(b)||x(b))?na.test(a)?b.getElementsByClassName(a.slice(1)):pa.test(a)?b.getElementsByTagName(a):b.querySelectorAll(a):[]}var B=function(){function a(a,c){if(a){if(a instanceof B)return a;var b=a;if(C(a)){if(b=(c instanceof B?c[0]:c)||k,b=ma.test(a)?b.getElementById(a.slice(1)):oa.test(a)?qa(a):v(a,b),!b)return}else if(D(a))return this.ready(a);if(b.nodeType||b===m)b=[b];this.length=b.length;a=0;for(c=this.length;a<c;a++)this[a]=b[a]}}a.prototype.init=function(b,c){return new a(b,c)};return a}(),E=B.prototype,F=E.init;F.fn=F.prototype=E;E.length=0;E.splice=la;"function"===typeof Symbol&&(E[Symbol.iterator]=r[Symbol.iterator]);E.map=function(a){return F(fa.apply([],ia.call(this,function(b,c){return a.call(b,c,b)})))};E.slice=function(a,b){return F(ka.call(this,a,b))};var ra=/-([a-z])/g;function G(a){return a.replace(ra,function(a,c){return c.toUpperCase()})}F.guid=1;function sa(a,b){var c=a&&(a.matches||a.webkitMatchesSelector||a.msMatchesSelector);return!!c&&!!b&&c.call(a,b)}function H(a){return!!a&&a===a.window}function w(a){return!!a&&9===a.nodeType}function x(a){return!!a&&1===a.nodeType}function D(a){return"function"===typeof a}function C(a){return"string"===typeof a}function ta(a){return!isNaN(parseFloat(a))&&isFinite(a)}function I(a){if("object"!==typeof a||null===a)return!1;a=Object.getPrototypeOf(a);return null===a||a===Object.prototype}F.isWindow=H;F.isFunction=D;F.isArray=q;F.isNumeric=ta;F.isPlainObject=I;E.get=function(a){if(void 0===a)return ka.call(this);a=Number(a);return this[0>a?a+this.length:a]};E.eq=function(a){return F(this.get(a))};E.first=function(){return this.eq(0)};E.last=function(){return this.eq(-1)};function J(a,b,c){if(c)for(c=a.length;c--&&!1!==b.call(a[c],c,a[c]););else if(I(a)){var d=Object.keys(a);c=0;for(var h=d.length;c<h;c++){var f=d[c];if(!1===b.call(a[f],f,a[f]))break}}else for(c=0,h=a.length;c<h&&!1!==b.call(a[c],c,a[c]);c++);return a}F.each=J;E.each=function(a){return J(this,a)};E.prop=function(a,b){if(a){if(C(a))return a=e[a]||a,2>arguments.length?this[0]&&this[0][a]:this.each(function(c,h){h[a]=b});for(var c in a)this.prop(c,a[c]);return this}};E.removeProp=function(a){return this.each(function(b,c){delete c[e[a]||a]})};function K(){for(var a=[],b=0;b<arguments.length;b++)a[b]=arguments[b];b="boolean"===typeof a[0]?a.shift():!1;var c=a.shift(),d=a.length;if(!c)return{};if(!d)return K(b,F,c);for(var h=0;h<d;h++){var f=a[h],g;for(g in f)b&&(q(f[g])||I(f[g]))?(c[g]&&c[g].constructor===f[g].constructor||(c[g]=new f[g].constructor),K(b,c[g],f[g])):c[g]=f[g]}return c}F.extend=K;E.extend=function(a){return K(E,a)};function L(a){return C(a)?function(b,c){return sa(c,a)}:D(a)?a:a instanceof B?function(b,c){return a.is(c)}:a?function(b,c){return c===a}:function(){return!1}}E.filter=function(a){var b=L(a);return F(t.call(this,function(a,d){return b.call(a,d,a)}))};function M(a,b){return b?a.filter(b):a}var ua=/\S+/g;function N(a){return C(a)?a.match(ua)||[]:[]}E.hasClass=function(a){return!!a&&u.call(this,function(b){return x(b)&&b.classList.contains(a)})};E.removeAttr=function(a){var b=N(a);return this.each(function(a,d){x(d)&&J(b,function(a,b){d.removeAttribute(b)})})};E.attr=function(a,b){if(a){if(C(a)){if(2>arguments.length){if(!this[0]||!x(this[0]))return;var c=this[0].getAttribute(a);return null===c?void 0:c}return void 0===b?this:null===b?this.removeAttr(a):this.each(function(c,h){x(h)&&h.setAttribute(a,b)})}for(c in a)this.attr(c,a[c]);return this}};E.toggleClass=function(a,b){var c=N(a),d=void 0!==b;return this.each(function(a,f){x(f)&&J(c,function(a,c){d?b?f.classList.add(c):f.classList.remove(c):f.classList.toggle(c)})})};E.addClass=function(a){return this.toggleClass(a,!0)};E.removeClass=function(a){return arguments.length?this.toggleClass(a,!1):this.attr("class","")};function O(a,b,c,d){for(var h=[],f=D(b),g=d&&L(d),y=0,z=a.length;y<z;y++)if(f){var l=b(a[y]);l.length&&ja.apply(h,l)}else for(l=a[y][b];!(null==l||d&&g(-1,l));)h.push(l),l=c?l[b]:null;return h}function P(a){return 1<a.length?t.call(a,function(a,c,d){return ha.call(d,a)===c}):a}F.unique=P;E.add=function(a,b){return F(P(this.get().concat(F(a,b).get())))};function Q(a,b,c){if(x(a)){var d=m.getComputedStyle(a,null);return c?d.getPropertyValue(b)||void 0:d[b]||a.style[b]}}function R(a,b){return parseInt(Q(a,b),10)||0}var S=/^--/,T={},va=ca.style,wa=["webkit","moz","ms"];function xa(a,b){void 0===b&&(b=S.test(a));if(b)return a;if(!T[a]){b=G(a);var c=""+b[0].toUpperCase()+b.slice(1);b=(b+" "+wa.join(c+" ")+c).split(" ");J(b,function(b,c){if(c in va)return T[a]=c,!1})}return T[a]}var ya={animationIterationCount:!0,columnCount:!0,flexGrow:!0,flexShrink:!0,fontWeight:!0,gridArea:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnStart:!0,gridRow:!0,gridRowEnd:!0,gridRowStart:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,widows:!0,zIndex:!0};function za(a,b,c){void 0===c&&(c=S.test(a));return c||ya[a]||!ta(b)?b:b+"px"}E.css=function(a,b){if(C(a)){var c=S.test(a);a=xa(a,c);if(2>arguments.length)return this[0]&&Q(this[0],a,c);if(!a)return this;b=za(a,b,c);return this.each(function(d,f){x(f)&&(c?f.style.setProperty(a,b):f.style[a]=b)})}for(var d in a)this.css(d,a[d]);return this};var Aa=/^\s+|\s+$/;function Ba(a,b){a=a.dataset[b]||a.dataset[G(b)];return Aa.test(a)?a:aa(JSON.parse,a)}E.data=function(a,b){if(!a){if(!this[0])return;var c={},d;for(d in this[0].dataset)c[d]=Ba(this[0],d);return c}if(C(a))return 2>arguments.length?this[0]&&Ba(this[0],a):void 0===b?this:this.each(function(c,d){c=b;c=aa(JSON.stringify,c);d.dataset[G(a)]=c});for(d in a)this.data(d,a[d]);return this};function Ca(a,b){var c=a.documentElement;return Math.max(a.body["scroll"+b],c["scroll"+b],a.body["offset"+b],c["offset"+b],c["client"+b])}function Da(a,b){return R(a,"border"+(b?"Left":"Top")+"Width")+R(a,"padding"+(b?"Left":"Top"))+R(a,"padding"+(b?"Right":"Bottom"))+R(a,"border"+(b?"Right":"Bottom")+"Width")}J([!0,!1],function(a,b){J(["Width","Height"],function(a,d){E[(b?"outer":"inner")+d]=function(c){if(this[0])return H(this[0])?b?this[0]["inner"+d]:this[0].document.documentElement["client"+d]:w(this[0])?Ca(this[0],d):this[0][(b?"offset":"client")+d]+(c&&b?R(this[0],"margin"+(a?"Top":"Left"))+R(this[0],"margin"+(a?"Bottom":"Right")):0)}})});J(["Width","Height"],function(a,b){var c=b.toLowerCase();E[c]=function(d){if(!this[0])return void 0===d?void 0:this;if(!arguments.length)return H(this[0])?this[0].document.documentElement["client"+b]:w(this[0])?Ca(this[0],b):this[0].getBoundingClientRect()[c]-Da(this[0],!a);var h=parseInt(d,10);return this.each(function(b,d){x(d)&&(b=Q(d,"boxSizing"),d.style[c]=za(c,h+("border-box"===b?Da(d,!a):0)))})}});var U={};E.toggle=function(a){return this.each(function(b,c){if(x(c))if(void 0===a?"none"===Q(c,"display"):a){if(c.style.display=c.___cd||"","none"===Q(c,"display")){b=c.style;c=c.tagName;if(U[c])c=U[c];else{var d=n(c);k.body.insertBefore(d,null);var h=Q(d,"display");k.body.removeChild(d);c=U[c]="none"!==h?h:"block"}b.display=c}}else c.___cd=Q(c,"display"),c.style.display="none"})};E.hide=function(){return this.toggle(!1)};E.show=function(){return this.toggle(!0)};function Ea(a,b){return!b||!u.call(b,function(b){return 0>a.indexOf(b)})}var V={focus:"focusin",blur:"focusout"},W={mouseenter:"mouseover",mouseleave:"mouseout"},Fa=/^(mouse|pointer|contextmenu|drag|drop|click|dblclick)/i;function Ga(a,b,c,d,h){var f=a.___ce=a.___ce||{};f[b]=f[b]||[];f[b].push([c,d,h]);a.addEventListener(b,h)}function X(a){a=a.split(".");return[a[0],a.slice(1).sort()]}function Y(a,b,c,d,h){var f=a.___ce=a.___ce||{};if(b)f[b]&&(f[b]=f[b].filter(function(f){var g=f[0],z=f[1];f=f[2];if(h&&f.guid!==h.guid||!Ea(g,c)||d&&d!==z)return!0;a.removeEventListener(b,f)}));else for(b in f)Y(a,b,c,d,h)}E.off=function(a,b,c){var d=this;if(void 0===a)this.each(function(a,b){(x(b)||w(b)||H(b))&&Y(b)});else if(C(a))D(b)&&(c=b,b=""),J(N(a),function(a,h){a=X(h);h=a[0];var f=a[1],g=W[h]||V[h]||h;d.each(function(a,d){(x(d)||w(d)||H(d))&&Y(d,g,f,b,c)})});else for(var h in a)this.off(h,a[h]);return this};E.on=function(a,b,c,d,h){var f=this;if(!C(a)){for(var g in a)this.on(g,b,c,a[g],h);return this}C(b)||(void 0!==b&&null!==b&&(void 0!==c&&(d=c),c=b),b="");D(d)||(d=c,c=void 0);if(!d)return this;J(N(a),function(a,g){a=X(g);g=a[0];var l=a[1],z=W[g]||V[g]||g,y=g in W,Ka=g in V;z&&f.each(function(a,f){if(x(f)||w(f)||H(f))a=function La(a){if(a.target["___i"+a.type])return a.stopImmediatePropagation();if(!a.namespace||Ea(l,a.namespace.split(".")))if(b||!(Ka&&(a.target!==f||a.___ot===z)||y&&a.relatedTarget&& f.contains(a.relatedTarget))){var g=f;if(b){for(var A=a.target;!sa(A,b);){if(A===f)return;A=A.parentNode;if(!A)return}g=A;a.___cd=!0}a.___cd&&Object.defineProperty(a,"currentTarget",{configurable:!0,get:function(){return g}});Object.defineProperty(a,"data",{configurable:!0,get:function(){return c}});A=d.call(g,a,a.___td);h&&Y(f,z,l,b,La);!1===A&&(a.preventDefault(),a.stopPropagation())}},a.guid=d.guid=d.guid||F.guid++,Ga(f,z,l,b,a)})});return this};E.one=function(a,b,c,d){return this.on(a,b,c,d,!0)};E.ready=function(a){function b(){return setTimeout(a,0,F)}"loading"!==k.readyState?b():k.addEventListener("DOMContentLoaded",b);return this};E.trigger=function(a,b){if(C(a)){var c=X(a),d=c[0];c=c[1];var h=W[d]||V[d]||d;if(!h)return this;var f=Fa.test(h)?"MouseEvents":"HTMLEvents";a=k.createEvent(f);a.initEvent(h,!0,!0);a.namespace=c.join(".");a.___ot=d}a.___td=b;var g=a.___ot in V;return this.each(function(b,c){g&&D(c[a.___ot])&&(c["___i"+a.type]=!0,c[a.___ot](),c["___i"+a.type]=!1);c.dispatchEvent(a)})};function Ha(a){return a.multiple&&a.options?O(t.call(a.options,function(a){return a.selected&&!a.disabled&&!a.parentNode.disabled}),"value"):a.value||""}var Ia=/%20/g,Ja=/\r?\n/g,Ma=/file|reset|submit|button|image/i,Na=/radio|checkbox/i;E.serialize=function(){var a="";this.each(function(b,c){J(c.elements||[c],function(b,c){c.disabled||!c.name||"FIELDSET"===c.tagName||Ma.test(c.type)||Na.test(c.type)&&!c.checked||(b=Ha(c),void 0!==b&&(b=q(b)?b:[b],J(b,function(b,d){b=a;d="&"+encodeURIComponent(c.name)+"="+encodeURIComponent(d.replace(Ja,"\r\n")).replace(Ia,"+");a=b+d})))})});return a.slice(1)};E.val=function(a){return arguments.length?this.each(function(b,c){if((b=c.multiple&&c.options)||Na.test(c.type)){var d=q(a)?ia.call(a,String):null===a?[]:[String(a)];b?J(c.options,function(a,b){b.selected=0<=d.indexOf(b.value)},!0):c.checked=0<=d.indexOf(c.value)}else c.value=void 0===a||null===a?"":a}):this[0]&&Ha(this[0])};E.clone=function(){return this.map(function(a,b){return b.cloneNode(!0)})};E.detach=function(a){M(this,a).each(function(a,c){c.parentNode&&c.parentNode.removeChild(c)});return this};var Oa=/^\s*<(\w+)[^>]*>/,Pa=/^<(\w+)\s*\/?>(?:<\/\1>)?$/,Qa={"*":ca,tr:da,td:ea,th:ea,thead:p,tbody:p,tfoot:p};function qa(a){if(!C(a))return[];if(Pa.test(a))return[n(RegExp.$1)];var b=Oa.test(a)&&RegExp.$1;b=Qa[b]||Qa["*"];b.innerHTML=a;return F(b.childNodes).detach().get()}F.parseHTML=qa;E.empty=function(){return this.each(function(a,b){for(;b.firstChild;)b.removeChild(b.firstChild)})};E.html=function(a){return arguments.length?void 0===a?this:this.each(function(b,c){x(c)&&(c.innerHTML=a)}):this[0]&&this[0].innerHTML};E.remove=function(a){M(this,a).detach().off();return this};E.text=function(a){return void 0===a?this[0]?this[0].textContent:"":this.each(function(b,c){x(c)&&(c.textContent=a)})};E.unwrap=function(){this.parent().each(function(a,b){"BODY"!==b.tagName&&(a=F(b),a.replaceWith(a.children()))});return this};E.offset=function(){var a=this[0];if(a)return a=a.getBoundingClientRect(),{top:a.top+m.pageYOffset,left:a.left+m.pageXOffset}};E.offsetParent=function(){return this.map(function(a,b){for(a=b.offsetParent;a&&"static"===Q(a,"position");)a=a.offsetParent;return a||ba})};E.position=function(){var a=this[0];if(a){var b="fixed"===Q(a,"position"),c=b?a.getBoundingClientRect():this.offset();if(!b){var d=a.ownerDocument;for(b=a.offsetParent||d.documentElement;(b===d.body||b===d.documentElement)&&"static"===Q(b,"position");)b=b.parentNode;b!==a&&x(b)&&(d=F(b).offset(),c.top-=d.top+R(b,"borderTopWidth"),c.left-=d.left+R(b,"borderLeftWidth"))}return{top:c.top-R(a,"marginTop"),left:c.left-R(a,"marginLeft")}}};E.children=function(a){return M(F(P(O(this,function(a){return a.children}))),a)};E.contents=function(){return F(P(O(this,function(a){return"IFRAME"===a.tagName?[a.contentDocument]:"TEMPLATE"===a.tagName?a.content.childNodes:a.childNodes})))};E.find=function(a){return F(P(O(this,function(b){return v(a,b)})))};var Ra=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g,Sa=/^$|^module$|\/(java|ecma)script/i,Ta=["type","src","nonce","noModule"];function Ua(a,b){a=F(a);a.filter("script").add(a.find("script")).each(function(a,d){if(Sa.test(d.type)&&ba.contains(d)){var c=n("script");c.text=d.textContent.replace(Ra,"");J(Ta,function(a,b){d[b]&&(c[b]=d[b])});b.head.insertBefore(c,null);b.head.removeChild(c)}})}function Z(a,b,c,d,h,f,g,y){J(a,function(a,f){J(F(f),function(a,f){J(F(b),function(b,g){var l=c?g:f;b=c?a:b;g=c?f:g;l=b?l.cloneNode(!0):l;b=!b;h?g.insertBefore(l,d?g.firstChild:null):g.parentNode.insertBefore(l,d?g:g.nextSibling);b&&Ua(l,g.ownerDocument)},y)},g)},f);return b}E.after=function(){return Z(arguments,this,!1,!1,!1,!0,!0)};E.append=function(){return Z(arguments,this,!1,!1,!0)};E.appendTo=function(a){return Z(arguments,this,!0,!1,!0)};E.before=function(){return Z(arguments,this,!1,!0)};E.insertAfter=function(a){return Z(arguments,this,!0,!1,!1,!1,!1,!0)};E.insertBefore=function(a){return Z(arguments,this,!0,!0)};E.prepend=function(){return Z(arguments,this,!1,!0,!0,!0,!0)};E.prependTo=function(a){return Z(arguments,this,!0,!0,!0,!1,!1,!0)};E.replaceWith=function(a){return this.before(a).remove()};E.replaceAll=function(a){F(a).replaceWith(this);return this};E.wrapAll=function(a){a=F(a);for(var b=a[0];b.children.length;)b=b.firstElementChild;this.first().before(a);return this.appendTo(b)};E.wrap=function(a){return this.each(function(b,c){var d=F(a)[0];F(c).wrapAll(b?d.cloneNode(!0):d)})};E.wrapInner=function(a){return this.each(function(b,c){b=F(c);c=b.contents();c.length?c.wrapAll(a):b.append(a)})};E.has=function(a){var b=C(a)?function(b,d){return v(a,d).length}:function(b,d){return d.contains(a)};return this.filter(b)};E.is=function(a){var b=L(a);return u.call(this,function(a,d){return b.call(a,d,a)})};E.next=function(a,b,c){return M(F(P(O(this,"nextElementSibling",b,c))),a)};E.nextAll=function(a){return this.next(a,!0)};E.nextUntil=function(a,b){return this.next(b,!0,a)};E.not=function(a){var b=L(a);return this.filter(function(c,d){return(!C(a)||x(d))&&!b.call(d,c,d)})};E.parent=function(a){return M(F(P(O(this,"parentNode"))),a)};E.index=function(a){var b=a?F(a)[0]:this[0];a=a?this:F(b).parent().children();return ha.call(a,b)};E.closest=function(a){var b=this.filter(a);if(b.length)return b;var c=this.parent();return c.length?c.closest(a):b};E.parents=function(a,b){return M(F(P(O(this,"parentElement",!0,b))),a)};E.parentsUntil=function(a,b){return this.parents(b,a)};E.prev=function(a,b,c){return M(F(P(O(this,"previousElementSibling",b,c))),a)};E.prevAll=function(a){return this.prev(a,!0)};E.prevUntil=function(a,b){return this.prev(b,!0,a)};E.siblings=function(a){return M(F(P(O(this,function(a){return F(a).parent().children().not(a)}))),a)};"undefined"!==typeof exports?module.exports=F:m.cash=m.$=F;})();
 
 var elementos_css ={};
 var blocos_posicao ={};
 var elementos_posicao ={};
 var elementos_popup ={};
 var elementos_botoes_evento ={};
 var pagina_controle ={
 'classe_bloco':'gpc-b',
 'classe_elemento':'gpc-e',
 'classe_elemento_antigo':'gpc-elemento',
 'classe_elemento_interno':'c',
 'classe_elemento_interno_antigo':'conteudo',
 'elementos_timer':{}
};
 var largura_tela, altura_tela, timeout_resize;
 
 function GreatResize(){
 let tamanho_tela = $(window).width();
 let zoom_default = gpages_viewport_padrao();
 
 function iOS(){return ['iPad Simulator', 'iPhone Simulator', 'iPod Simulator', 'iPad', 'iPhone', 'iPod'].includes(navigator.platform) || (navigator.userAgent.includes("Mac") && "ontouchend" in document)}
 if(tamanho_tela <= 1200){
 let controle = 1200;
 if(tamanho_tela > 360 && tamanho_tela <= 800){
 $('.gpc-b').each(function(){if($(this).css('background-attachment') == 'fixed'){$(this).css('background-position','');}});
 if(iOS()){$('meta[name="viewport"]').attr('content',zoom_default);}
 else{$('body').css('zoom','');}
 return;
}else if(tamanho_tela <= 360){controle = 360;}
 let proporcao = (((tamanho_tela*100)/controle)).toFixed(5), novo_tamanho;
 novo_tamanho = (tamanho_tela-(tamanho_tela*(proporcao/100)));
 if(novo_tamanho != 0){
 $('.gpc-b').each(function(i,bloco){
 if($(bloco).css('background-attachment') == 'fixed'){
 if(iOS()){$(bloco).css('background-attachment','initial');}
 if($(bloco).position().top >= $(window).height()){$(bloco).css('background-position',$(bloco).css('background-position-x')+' 100%');}
 else{$(bloco).css('background-position',$(bloco).css('background-position-x')+' 0%');}
}
});
 if(iOS()){
 $('meta[name="viewport"]').attr('content',gpages_viewport_zoom(novo_tamanho,proporcao));
}else{$('body').css({'zoom':proporcao+'%'});}
}else{
 if(iOS()){
 $('.gpc-b').each(function(i,bloco){
 if($(bloco).css('background-attachment') == 'fixed'){
 $(bloco).css('background-attachment','initial');
 if($(bloco).position().top >= $(window).height()){$(bloco).css('background-position',$(bloco).css('background-position-x')+' 100%');}
 else{$(bloco).css('background-position',$(bloco).css('background-position-x')+' 0%');}
}
});
}
}
}else{
 $('.gpc-b').each(function(i,bloco){if($(bloco).css('background-attachment') == 'fixed'){$(bloco).css('background-position','');}});
 if(iOS()){$('meta[name="viewport"]').attr('content',zoom_default);}
 else{$('body').css('zoom','');}
}
}
 GreatResize();
 $(function(){GreatResize();});
 window.addEventListener('resize', function(e){
 e.preventDefault();
 e.stopPropagation();
 if(timeout_resize){clearTimeout(timeout_resize);timeout_resize = null;}
 largura_tela = $(window).width();
 altura_tela = $(window).height();
 timeout_resize = setTimeout(function(){
 if($(window).width() == largura_tela && $(window).height() == altura_tela){GreatResize();}
},50);
},{passive:true});
 
 function GreatFontesAplicar(raiz, fator){
 if (!(fator > 0)) { return; }
 raiz.each(function(){
 var nos = [this].concat(Array.prototype.slice.call(this.querySelectorAll('*')));
 var medidos = [], i, n;
 for (i = 0; i < nos.length; i++){
 n = nos[i];
 if (n.nodeType !== 1 || !n.style || typeof n.style.setProperty !== 'function') continue;
 if (typeof n.namespaceURI === 'string' && n.namespaceURI.indexOf('svg') !== -1) continue;
 medidos.push([n, parseFloat(window.getComputedStyle(n).fontSize)]);
}
 for (i = 0; i < medidos.length; i++){
 if (medidos[i][1] > 0){ medidos[i][0].style.setProperty('font-size', (medidos[i][1]/(fator*fator))+'px', 'important'); }
}
});
}
 function GreatFontes(modal){
 if(modal == undefined){modal = false;}
 if((navigator.userAgent.match(/Android/i) && $(window).width() <= 800 && navigator.userAgent.match(/Instagram|FBAN|FBAV|FB_IAB|WhatsApp|BytedanceWebview|musical_ly|TikTok|Line\/|KAKAOTALK/i)) || (navigator.userAgent.match(/iPhone/i) && $(window).width() < 360)){
 
 $((modal ? '.gm ':'')+'.gpc-e').each(function(){
 
 var elemento = $(this);
 var elemento_id = elemento.attr('id');
 
 if (elementos_css.hasOwnProperty(elemento_id)){
 
 var elemento_conteudo = (elemento.hasClass('e_formulario') ? elemento.find('.gpc_botao') :elemento.children('.c'));
 if(!elemento_conteudo.length){ elemento_conteudo = elemento.children('[class*="typography-"]').first(); }
 
 if (Math.abs(parseFloat(elemento_conteudo.css('font-size')) - parseFloat(elementos_css[elemento_id]['fs'])) > 0.5){
 
 var fator = parseFloat(elemento_conteudo.css('font-size'))/parseFloat(elementos_css[elemento_id]['fs']);
 
 GreatFontesAplicar(elemento_conteudo, fator);
 
 if (elementos_css[elemento_id]['lh']){
 
 elemento_conteudo.css('line-height',elementos_css[elemento_id]['lh']);
}
 
 if (elemento.hasClass('e_timer')){
 
 if (parseFloat(elemento_conteudo.css('font-size')) != elementos_css[elemento_id]['fs']){
 elemento_conteudo.find('.contador_titulos').css('line-height','1');
 elemento_conteudo.find('.contador_itens').children('span').css('line-height','1.2');
}
}else if (elemento.hasClass('e_formulario')){
 
 var fieldset = elemento.find('fieldset');
 if (fieldset.length){ GreatFontesAplicar(fieldset, fator); }
}
}
}
});
}
}
 $(function(){
 
 GreatFontes();
});
 
 
 $(function(){GreatLoader('iniciar');});
 
 var gle_fontes ={}, gle_css ={}, gle_scripts ={};
 
 function GreatLoader(acao){
 
 
 gle_fontes['elementos'] = $('.gle_fontes');
 gle_fontes['encontrados'] = gle_fontes['elementos'].length;
 gle_fontes['carregados'] = 0;
 
 if (gle_fontes['encontrados'] != 0){
 InserirFontes(acao);
 setTimeout(function(){CarregarFontes();},4500);
}else{CarregarFontes();}
 
 setTimeout(function(){
 
 gle_scripts['elementos'] = $('.gle_scripts');
 gle_scripts['encontrados'] = gle_scripts['elementos'].length;
 gle_scripts['carregados'] = 0;
 
 if (gle_scripts['encontrados'] != 0){
 InserirScripts(acao);
}else{if (acao == 'iniciar'){if (window.InserirScriptsInline != undefined){InserirScriptsInline();}}}
},20);
 
 setTimeout(function(){
 
 gle_css = $('.gle_css');
 
 InserirCss(acao);
},30);
 
 setTimeout(function(){
 GObserver.instalar({
 'elemento' :'.e_animacoes',
 'antecipacao' :0,
 'executar' :function(elemento){
 (function(elemento){
 var elemento_carregando = setInterval(function(){
 if (!$(elemento).hasClass('se_imagem') && !$(elemento).hasClass('se_video') && !$(elemento).hasClass('se_caixa') && !$(elemento).find('.c').hasClass('se_fonte') && !$(elemento).hasClass('se_slider')){
 
 clearInterval(elemento_carregando);
 
 var elemento_id = $(elemento).attr('id').replace('_d', '').replace('_m', '');
 var elemento_informacoes = ($(elemento).hasClass('e_video') && $(elemento).find('.carregando').length ? $(elemento).find('.carregando') :$(elemento).find('.c'));
 var animacao_nome = $(elemento_informacoes).attr('data-animation-nome');
 var animacao_duration = ($(elemento_informacoes).attr('data-animation-duration') ? $(elemento_informacoes).attr('data-animation-duration')+'ms' :'1000ms');
 var animacao_delay = ($(elemento_informacoes).attr('data-animation-delay') ? $(elemento_informacoes).attr('data-animation-delay')+'ms' :'0ms');
 var animacao_repeat = ($(elemento_informacoes).attr('data-animation-repeat') == 'loop' ? 'infinite' :'');
 
 if (animacao_nome == 'slide' || animacao_nome == 'zoom' || animacao_nome == 'flip'){var animacao_tipo = 'cubic-bezier(.25,.46,.45,.94)';}
 else if (animacao_nome == 'fade'){var animacao_tipo = 'cubic-bezier(0.390, 0.575, 0.565, 1.000)';}
 else if (animacao_nome == 'roll'){var animacao_tipo = 'ease-out';}
 else if (animacao_nome == 'fold'){var animacao_tipo = 'cubic-bezier(.175,.885,.32,1.275)';}
 else{var animacao_tipo = '';}
 
 $(elemento).removeClass('e_animacoes');
 if($(elemento).hasClass('e_faq')){
 var itens = $(elemento).find('.gac-item');
 for (var i = 0;i < itens.length;i++){
 $(itens[i]).css({
 'animation':elemento_id+'_animacao '+animacao_duration+' '+animacao_tipo+' '+(parseInt(animacao_delay)+(500*i))+'ms '+animacao_repeat+' both',
 '-webkit-animation':elemento_id+'_animacao '+animacao_duration+' '+animacao_tipo+' '+(parseInt(animacao_delay)+(500*i))+'ms '+animacao_repeat+' both',
 'transform':'translate3d(0,0,0)',
 '-webkit-transform':'translate3d(0,0,0)'
 });
}
}else{
 $(elemento).find('.c').css({
 'animation':elemento_id+'_animacao '+animacao_duration+' '+animacao_tipo+' '+animacao_delay+' '+animacao_repeat+' both',
 '-webkit-animation':elemento_id+'_animacao '+animacao_duration+' '+animacao_tipo+' '+animacao_delay+' '+animacao_repeat+' both',
 'transform':'translate3d(0,0,0)',
 '-webkit-transform':'translate3d(0,0,0)'
});
}
 
 $(elemento_informacoes).removeAttr('data-animation-nome data-animation-duration data-animation-delay data-animation-repeat');
 }
}, 50);
})(elemento);
}
});
},30);
 
 setTimeout(function(){
 GObserver.instalar({
 'elemento' :'.se_imagem',
 'antecipacao' :600,
 'executar' :function(elemento){
 
 if (elemento.querySelector('picture')){elemento.classList.remove('se_imagem');elemento.removeAttribute('ll_src');elemento.removeAttribute('ll_src_mobile');return;}
 
 if (window.innerWidth <= 800){var dispositivo = 'mobile';}else if (window.innerWidth > 800){var dispositivo = 'desktop';}

 var img_mobile = elemento.getAttribute('ll_src_mobile');
 var img_desktop = elemento.getAttribute('ll_src');
 if (img_mobile == 'null' || img_mobile == 'undefined'){img_mobile = null;}
 if (img_desktop == 'null' || img_desktop == 'undefined'){img_desktop = null;}
 var src_desktop = img_desktop || img_mobile;
 var src_mobile = img_mobile || src_desktop;
 var interno_img = elemento.querySelector('.'+pagina_controle['classe_elemento_interno']);
 var ll_largura = (interno_img && interno_img.getAttribute('gpc_largura_imagem')) ? interno_img.getAttribute('gpc_largura_imagem') :'';
 var ll_altura = (interno_img && interno_img.getAttribute('gpc_altura_imagem')) ? interno_img.getAttribute('gpc_altura_imagem') :'';
 var alt_raw = elemento.getAttribute('data-ll-alt') || '';
 var src_download = (dispositivo == 'mobile' && img_mobile) ? img_mobile :(img_desktop || img_mobile);

 if (!src_download){
 elemento.removeAttribute('ll_src');
 elemento.removeAttribute('ll_src_mobile');
 elemento.removeAttribute('data-ll-alt');
 if (interno_img){
 interno_img.removeAttribute('data-ll-alt');
 interno_img.removeAttribute('gpc_ratio_imagem');
 interno_img.removeAttribute('gpc_altura_imagem');
 interno_img.removeAttribute('gpc_largura_imagem');
}
 elemento.classList.remove('se_imagem');
 if (elemento.children[0]){elemento.children[0].innerHTML = '<div class="imagem_fundo fallback_background"></div>';}
 return;
}

 var imagem_download = new Image();

 imagem_download.onload = function(e){
 if (imagem_download.decode && !imagem_download.__decodificada){
 imagem_download.__decodificada = 1;
 imagem_download.decode().then(function(){imagem_download.onload(e);}).catch(function(){imagem_download.onload(e);});
 return;
}

 imagem_download.onload = null;
 imagem_download.onerror = null;

 elemento.removeAttribute('ll_src');
 elemento.removeAttribute('ll_src_mobile');
 elemento.removeAttribute('data-ll-alt');
 if (interno_img){
 interno_img.removeAttribute('data-ll-alt');
 interno_img.removeAttribute('gpc_ratio_imagem');
 interno_img.removeAttribute('gpc_altura_imagem');
 interno_img.removeAttribute('gpc_largura_imagem');
}
 elemento.classList.remove('se_imagem');
 var container = elemento.children[0];
 if (!container){return;}
 while (container.firstChild){container.removeChild(container.firstChild);}
 if (ll_largura && ll_altura){
 var source = document.createElement('source');
 source.setAttribute('media', '(max-width: 800px)');
 source.setAttribute('srcset', src_mobile);
 var picture = document.createElement('picture');
 picture.appendChild(source);
 imagem_download.className = 'imagem_fundo';
 imagem_download.alt = alt_raw;
 imagem_download.setAttribute('width', ll_largura);
 imagem_download.setAttribute('height', ll_altura);
 picture.appendChild(imagem_download);
 container.appendChild(picture);
}else{
 var fundo = document.createElement('div');
 fundo.className = 'imagem_fundo';
 container.appendChild(fundo);
}
};
 imagem_download.onerror = function(e){

 elemento.removeAttribute('ll_src');
 elemento.removeAttribute('ll_src_mobile');
 elemento.removeAttribute('data-ll-alt');
 if (interno_img){
 interno_img.removeAttribute('data-ll-alt');
 interno_img.removeAttribute('gpc_ratio_imagem');
 interno_img.removeAttribute('gpc_altura_imagem');
 interno_img.removeAttribute('gpc_largura_imagem');
}
 elemento.classList.remove('se_imagem');
 if (elemento.children[0]){elemento.children[0].innerHTML = '<div class="imagem_fundo fallback_background"></div>';}
};
 imagem_download.src = src_download;
}
});
},40);
 
 setTimeout(function(){
 GObserver.instalar({
 'elemento' :'.ll_picture',
 'antecipacao' :600,
 'executar' :function(element){
 var sources = element.querySelectorAll('source[ll_srcset]');
 for (var index = 0;index < sources.length;index++){
 sources[index].setAttribute('srcset', sources[index].getAttribute('ll_srcset'));
 sources[index].removeAttribute('ll_srcset');
}
 element.classList.remove('ll_picture');
}
});
},40);
 
 setTimeout(function(){
 GObserver.instalar({
 'elemento' :'.se_caixa',
 'antecipacao' :500,
 'executar' :function(elemento){
 
 if (window.innerWidth <= 800){var dispositivo = 'mobile';}else if (window.innerWidth > 800){var dispositivo = 'desktop';}
 
 var elemento_carregando_src = '';
 if (dispositivo == 'mobile' && elemento.getAttribute('ll_src_mobile')){elemento_carregando_src = elemento.getAttribute('ll_src_mobile');}
 else if (dispositivo == 'desktop' && elemento.getAttribute('ll_src')){elemento_carregando_src = elemento.getAttribute('ll_src');}
 if (elemento_carregando_src && elemento_carregando_src != 'null' && elemento_carregando_src != 'undefined'){
 
 var imagem_download = new Image();
 imagem_download.src = elemento_carregando_src;
 imagem_download.onload = function(e){
 if (imagem_download.decode && !imagem_download.__decodificada){
 imagem_download.__decodificada = 1;
 imagem_download.decode().then(function(){imagem_download.onload(e);}).catch(function(){imagem_download.onload(e);});
 return;
}
 
 elemento.removeAttribute('ll_src');
 elemento.removeAttribute('ll_src_mobile');
 elemento.classList.remove('se_caixa');
};
 imagem_download.onerror = function(e){
 elemento.removeAttribute('ll_src');
 elemento.removeAttribute('ll_src_mobile');
 elemento.classList.remove('se_caixa');
 elemento.children[0].classList.add('fallback_background');
};
}else{
 elemento.classList.remove('se_caixa');
 elemento.removeAttribute('ll_src');
 elemento.removeAttribute('ll_src_mobile');
}
}
});
},40);
 
 setTimeout(function(){
 GObserver.instalar({
 'elemento' :'.se_slider',
 'antecipacao' :500,
 'executar' :function(elemento){
 
 if (window.innerWidth <= 800){var dispositivo = 'mobile';}
 else if (window.innerWidth > 800){var dispositivo = 'desktop';}
 
 var imagens = $(elemento).find('.imagem');
 if(imagens.length){
 imagens.each(function(i,imagem){
 var elemento_carregando_src = '';
 if (dispositivo == 'mobile' && imagem.getAttribute('ll_src_mobile')){elemento_carregando_src = imagem.getAttribute('ll_src_mobile');}
 else if (dispositivo == 'desktop' && imagem.getAttribute('ll_src')){elemento_carregando_src = imagem.getAttribute('ll_src');}
 if (elemento_carregando_src && elemento_carregando_src != 'null' && elemento_carregando_src != 'undefined'){
 
 var imagem_download = new Image();
 imagem_download.src = elemento_carregando_src;
 imagem_download.onload = function(e){
 if (imagem_download.decode && !imagem_download.__decodificada){
 imagem_download.__decodificada = 1;
 imagem_download.decode().then(function(){imagem_download.onload(e);}).catch(function(){imagem_download.onload(e);});
 return;
}
 
 imagem.removeAttribute('ll_src');
 imagem.removeAttribute('ll_src_mobile');
 imagem.closest('.'+pagina_controle['classe_elemento']).classList.remove('se_slider');
 if(imagem.classList.contains('gsi_clone')){imagem.style.backgroundImage = 'url('+elemento_carregando_src+')';}
};
 imagem_download.onerror = function(e){
 
 imagem.removeAttribute('ll_src');
 imagem.removeAttribute('ll_src_mobile');
 try{
 imagem.closest('.'+pagina_controle['classe_elemento']).classList.remove('se_slider');
 imagem.closest('.'+pagina_controle['classe_elemento']).children[0].classList.add('fallback_background');
 let id_slider = `gsi_${elemento.closest('.'+pagina_controle['classe_elemento']).getAttribute('id')}`;
 if(gsi_intervalo.hasOwnProperty(id_slider)){
 GSlideImage.destruir(id_slider);
 GSlideImage.iniciar(elemento.closest('.'+pagina_controle['classe_elemento']).getAttribute('id'));
 }else{
 GSlideImage.iniciar(elemento.closest('.'+pagina_controle['classe_elemento']).getAttribute('id'));
 }
}catch (error){
}
};
 }else{
 imagem.closest('.'+pagina_controle['classe_elemento']).classList.remove('se_slider');
 imagem.removeAttribute('ll_src');
 imagem.removeAttribute('ll_src_mobile');
 }
});
}
}
});
},400);
 
 setTimeout(function(){
 GObserver.instalar({
 'elemento' :'.ll_background',
 'antecipacao' :500,
 'executar' :function(elemento){
 
 if (window.innerWidth <= 800){var dispositivo = 'mobile';}
 else if (window.innerWidth > 800){var dispositivo = 'desktop';}
 
 var elemento_carregando_src = '';
 if (dispositivo == 'mobile' && elemento.getAttribute('ll_src_mobile')){elemento_carregando_src = elemento.getAttribute('ll_src_mobile');}
 else if (dispositivo == 'desktop' && elemento.getAttribute('ll_src')){elemento_carregando_src = elemento.getAttribute('ll_src');}
 if (elemento_carregando_src && elemento_carregando_src != 'null' && elemento_carregando_src != 'undefined'){
 
 var background_download = new Image();
 background_download.src = elemento_carregando_src;
 background_download.onload = function(e){
 
 elemento.removeAttribute('ll_src');
 elemento.removeAttribute('ll_src_mobile');
 elemento.classList.remove('ll_background');
};
 background_download.onerror = function(e){
 elemento.removeAttribute('ll_src');
 elemento.removeAttribute('ll_src_mobile');
 elemento.classList.remove('ll_background');
 elemento.classList.add('fallback_background');
};
}else{
 
 elemento.removeAttribute('ll_src');
 elemento.removeAttribute('ll_src_mobile');
 elemento.classList.remove('ll_background');
 elemento.classList.add('fallback_background');
}
}
});
},50);
 
 setTimeout(function(){
 GObserver.instalar({
 'elemento' :'.se_video',
 'antecipacao' :0,
 'executar' :function(elemento){
 
 if(document.getElementById(elemento.getAttribute('id')).getElementsByTagName('iframe').length == 0){
 
 var animacao_nome = (elemento.querySelector('.carregando').getAttribute('data-animation-nome') ? elemento.querySelector('.carregando').getAttribute('data-animation-nome') :'none');
 var animacao_duration = (elemento.querySelector('.carregando').getAttribute('data-animation-duration') ? elemento.querySelector('.carregando').getAttribute('data-animation-duration') :1000);
 var animacao_delay = (elemento.querySelector('.carregando').getAttribute('data-animation-delay') ? elemento.querySelector('.carregando').getAttribute('data-animation-delay') :0);
 var animacao_repeat = (elemento.querySelector('.carregando').getAttribute('data-animation-repeat') == 'loop' ? 'infinite' :'show');
 
 var video_download = document.createElement("iframe");
 console.log(elemento.getAttribute('ll_src'));
 video_download.setAttribute('src', elemento.getAttribute('ll_src'));
 video_download.setAttribute('frameborder', 0);
 video_download.setAttribute('allowfullscreen', '');
 video_download.setAttribute('mozallowfullscreen', '');
 video_download.setAttribute('webkitallowfullscreen', '');
 video_download.setAttribute('allow', 'accelerometer;autoplay;picture-in-picture');
 video_download.setAttribute('class', 'c e_video');
 video_download.setAttribute('data-animation-nome', animacao_nome);
 video_download.setAttribute('data-animation-duration', animacao_duration);
 video_download.setAttribute('data-animation-delay', animacao_delay);
 video_download.setAttribute('data-animation-repeat', animacao_repeat);
 video_download.onload = function(){
 if(document.getElementById(elemento.getAttribute('id')).querySelector('.carregando')){
 document.getElementById(elemento.getAttribute('id')).querySelector('.carregando').remove();
 }
 elemento.removeAttribute('ll_src');
 elemento.classList.remove('se_video');
};
 video_download.onreadystatechange = function(){
 if(document.getElementById(elemento.getAttribute('id')).querySelector('.carregando')){
 document.getElementById(elemento.getAttribute('id')).querySelector('.carregando').remove();
 }
 if (this.readyState == 'complete'){
 elemento.removeAttribute('ll_src');
 elemento.classList.remove('se_video');
 }
};
 
 document.getElementById(elemento.getAttribute('id')).appendChild(video_download);
}
}
});
},400);
}
 
 function InserirFontes(acao){
 if (gle_fontes['elementos'].length){
 for(var i = 0;i < gle_fontes['elementos'].length;i++){
 
 (function(index){
 
 var elemento = $(gle_fontes['elementos'][index]);
 
 gle_fontes['elementos'].splice(index, 1);
 
 var fonte = document.createElement('link');
 fonte.href = elemento.attr('gle_href');
 fonte.rel = 'stylesheet';
 fonte.media = 'all';
 fonte.onload = function(){
 
 elemento.remove();
 
 gle_fontes['carregados']++;
 
 CarregarFontes();
 
 InserirFontes(acao);
};
 fonte.onerror = function(){
 
 elemento.remove();
 
 gle_fontes['carregados']++;
 
 CarregarFontes();
 
 InserirFontes(acao);
};
 fonte.onreadystatechange = function(){if (this.readyState == 'complete'){
 
 elemento.remove();
 
 gle_fontes['carregados']++;
 
 CarregarFontes();
 
 InserirFontes(acao);
}};
 document.head.appendChild(fonte);
})(i, acao);
 
 break;
}
}
}
 function CarregarFontes(){
 var fontes_carregar = $('.se_fonte, .se_contador');
 if (fontes_carregar.length){
 for(var i = 0;i < fontes_carregar.length;i++){
 
 if ($(fontes_carregar[i]).hasClass('se_fonte')){$(fontes_carregar[i]).removeClass('se_fonte');}
 else{$(fontes_carregar[i]).removeClass('se_contador');}
}
}
}
 
 function InserirCss(acao){
 if (gle_css.length){
 for(var i = 0;i < gle_css.length;i++){
 
 (function(index){
 
 var elemento = $(gle_css[index]);
 
 gle_css.splice(index, 1);
 
 var fonte = document.createElement('link');
 
 for (var x = 0;x < elemento[0].attributes.length;x++){
 if(elemento[0].attributes[x].nodeName != 'rel'){fonte.setAttribute(elemento[0].attributes[x].nodeName.replace('gle_',''),elemento[0].attributes[x].nodeValue.replace('gle_css',''));}
}
 
 fonte.onload = function(){
 
 elemento.remove();
 
 InserirCss(acao);
};
 fonte.onerror = function(){
 
 elemento.remove();
 
 InserirCss(acao);
};
 fonte.onreadystatechange = function(){if (this.readyState == 'complete'){
 
 elemento.remove();
 
 InserirCss(acao);
}};
 document.body.appendChild(fonte);
})(i, acao);
 
 break;
}
}
}
 
 function InserirScripts(acao){
 if (gle_scripts['elementos'].length){
 for(var i = 0;i < gle_scripts['elementos'].length;i++){
 
 (function(index){
 
 var elemento = $(gle_scripts['elementos'][index]);
 
 gle_scripts['elementos'].splice(index, 1);
 
 var script = document.createElement('script');
 
 for (var x = 0;x < elemento[0].attributes.length;x++){
 let valor = elemento[0].attributes[x].nodeValue;
 if(elemento[0].attributes[x].nodeName != 'href'){
 valor = valor.replace(/dns-prefetch\s+?/gm,'');
 valor = valor.replace(/\s+?dns-prefetch/gm,'');
 valor = valor.replace(/preconnect\s+?/gm,'');
 valor = valor.replace(/\s+?preconnect/gm,'');
 valor = valor.replace('dns-prefetch','');
 valor = valor.replace('preconnect','');
 valor = valor.replace('gle_scripts','');
 if(elemento[0].attributes[x].nodeName != 'async'){script.setAttribute(elemento[0].attributes[x].nodeName,valor);}
}
}
 script.src = elemento.attr('href');
 script.type = 'text/javascript';
 script.defer = true;
 script.onload = function(){
 
 elemento.remove();
 
 gle_scripts['carregados']++;
 
 if (gle_scripts['encontrados'] == gle_scripts['carregados'] && acao == 'iniciar'){
 if (window.InserirScriptsInline != undefined){InserirScriptsInline();}
}
 
 InserirScripts(acao);
};
 script.onerror = function(){
 
 elemento.remove();
 
 gle_scripts['carregados']++;
 
 if (gle_scripts['encontrados'] == gle_scripts['carregados'] && acao == 'iniciar'){
 if (window.InserirScriptsInline != undefined){InserirScriptsInline();}
}
 
 InserirScripts(acao);
};
 script.onreadystatechange = function(){if (this.readyState == 'complete'){
 
 elemento.remove();
 
 gle_scripts['carregados']++;
 
 if (gle_scripts['encontrados'] == gle_scripts['carregados'] && acao == 'iniciar'){
 if (window.InserirScriptsInline != undefined){InserirScriptsInline();}
}
 
 InserirScripts(acao);
}};
 document.body.appendChild(script);
})(i, acao);
 
 break;
}
}
}
 
 
 if($('.'+pagina_controle['classe_elemento']+'.e_faq').length){
 setTimeout(function(){
 GAccordion.instalar();
},600);
}
 
 
 let phoneMaskGreat ={}, phoneMaskGreatCampo ={};
 function PhoneMaskIniciado(tel, id_campo){
 if(tel.parentNode && tel.parentNode.classList.contains('iti')){return true;}
 if(typeof phoneMaskGreat[id_campo] == 'object'){
 if(!phoneMaskGreatCampo[id_campo] || !document.contains(phoneMaskGreatCampo[id_campo])){try{phoneMaskGreat[id_campo].destroy();}catch(erro){}}
 delete phoneMaskGreat[id_campo];
 delete phoneMaskGreatCampo[id_campo];
}
 return false;
}
 // lista inline no mobile: enquanto aberta, sobe a linha do campo E o fieldset do passo — o
 // fieldset tem transform (passos do formulario), o que cria stacking context proprio; sem
 // subir o fieldset, o botao de enviar (z-index:50, irmao do fieldset) pinta por cima da lista.
 // Restaura ao fechar para nao interferir na sobreposicao dos passos do formulario.
 function SubirCampoListaDdi(evento){
 if(!Mobile()){return;}
 let campos = $(evento.target).closest('.gpc_campos');
 campos.css('z-index','9999');
 campos.closest('fieldset').css('z-index','9999');
}
 function RestaurarCampoListaDdi(evento){
 if(!Mobile()){return;}
 let campos = $(evento.target).closest('.gpc_campos');
 campos.css('z-index','');
 campos.closest('fieldset').css('z-index','');
}
 function bindEvents(){
 var caixa = $('gmf').last().attr('id');
 if(caixa != undefined){caixa = '#'+caixa+' ';}else{caixa = '';}
 
 let telefone = $(caixa+".gpc_campo.telefone");
 let telefone_ddi = $(caixa+".gpc_campo.telefone_ddi");
 if(telefone.length > 0){
 for (let i = 0;i < telefone.length;i++){
 const tel = telefone[i];
 let id_campo = '#'+$(tel).closest('.gpc-e').attr('id')+'#'+$(tel).attr('id');
 if(PhoneMaskIniciado(tel, id_campo)){continue;}
 phoneMaskGreat[id_campo] = window.intlTelInput(tel,{
 useFullscreenPopup:false,
 autoPlaceholder:"off",
 strictMode:true,
 initialCountry:"BR",
 onlyCountries:["BR"],
 allowDropdown:false,
 showFlags:false,
 utilsScript:"https://cdnjs.cloudflare.com/ajax/libs/intl-tel-input/25.3.1/build/js/intlTelInputWithUtils.min.js"
});
 phoneMaskGreatCampo[id_campo] = tel;
}
 
}
 if(telefone_ddi.length > 0){
 for (let i = 0;i < telefone_ddi.length;i++){
 const tel = telefone_ddi[i];
 let id_campo = '#'+$(tel).closest('.gpc-e').attr('id')+'#'+$(tel).attr('id');
 if(PhoneMaskIniciado(tel, id_campo)){continue;}
 phoneMaskGreat[id_campo] = window.intlTelInput(tel,{
 initialCountry:"BR",
 separateDialCode:true,
 useFullscreenPopup:false,
 strictMode:true,
 // no mobile a lista fica inline (posicionada pela lib dentro do proprio .iti): mesmo espaco de
 // coordenadas do campo, entao zoom/viewport escalado/teclado nao desalinham, e a lib nem
 // registra o listener que fecha a lista em qualquer scroll da window (so existe com
 // dropdownContainer) — era ele que fechava a lista sozinha no iOS, porque o foco da busca sobe
 // o teclado e o Safari rola a pagina. No desktop a lista segue no body para escapar do
 // overflow dos pop-ups.
 dropdownContainer:Mobile() ? null : document.body,
 loadUtils:() => import("https://cdn.jsdelivr.net/npm/intl-tel-input@25.3.1/build/js/utils.js")
});
 phoneMaskGreatCampo[id_campo] = tel;
 tel.addEventListener('open:countrydropdown', SubirCampoListaDdi);
 tel.addEventListener('close:countrydropdown', RestaurarCampoListaDdi);
 $(tel).on('countrychange', function(e){
 
 let countryData = phoneMaskGreat['#'+$(this).closest('.gpc-e').attr('id')+'#'+$(this).attr('id')].getSelectedCountryData();
 if (countryData.dialCode){
 tel.value = tel.value.replace(`+${countryData.dialCode}`, "");
 tel.value = tel.value.replace(`+ ${countryData.dialCode}`, "");
}
 
 ValidacaoCampos($(caixa+'#'+$(this).attr('id')));
});
}
}
 GFM.instalar({'elemento' :'#celular', 'mascara' :'(00) 0000-00009', 'placeholder' :'(__) ____-_____'});
 GFM.instalar({'elemento' :'input.cnpj', 'mascara' :'00.000.000/0000-00', 'placeholder' :'__.___.___/____-__'});
 GFM.instalar({'elemento' :'input.cpf', 'mascara' :'000.000.000-00', 'placeholder' :'___.___.___-__'});
 GFM.instalar({'elemento' :'input.hora', 'mascara' :'00:00', 'placeholder' :'__:__'});
 GFM.instalar({'elemento' :'input.data', 'mascara' :'00/00/0000', 'placeholder' :'__/__/____'});
 GFM.instalar({'elemento' :'input.datahora', 'mascara' :'00/00/0000 00:00', 'placeholder' :'__/__/____ __:__'});
 
 GTooltip.instalar({'elemento' :'.gtt-direita', 'direcao' :'direita'});
 GTooltip.instalar({'elemento' :'.gtt-esquerda', 'direcao' :'esquerda'});
 GTooltip.instalar({'elemento' :'.gtt-cima', 'direcao' :'cima'});
 GTooltip.instalar({'elemento' :'.gtt-baixo', 'direcao' :'baixo'});
 GTooltip.instalar({'elemento' :'.balao_direita', 'direcao' :'direita'});
 GTooltip.instalar({'elemento' :'.balao_esquerda', 'direcao' :'esquerda'});
 GTooltip.instalar({'elemento' :'.balao_cima', 'direcao' :'cima'});
 GTooltip.instalar({'elemento' :'.balao_baixo', 'direcao' :'baixo'});
}
 function Mobile(){
 if( /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ){return true;}
 return false;
}
 window.smoothScrollTo = function (endX, endY, duration){
 let startX = window.scrollX || window.pageXOffset,
 startY = window.scrollY || window.pageYOffset,
 distanceX = endX - startX,
 distanceY = endY - startY,
 startTime = new Date().getTime();
 let easeInOutQuart = function (time, from, distance, duration){
 if ((time /= duration / 2) < 1) return distance / 2 * time * time * time * time + from;
 return -distance / 2 * ((time -= 2) * time * time * time - 2) + from;
};
 let timer = window.setInterval(function (){
 let time = new Date().getTime() - startTime,
 newX = easeInOutQuart(time, startX, distanceX, duration),
 newY = easeInOutQuart(time, startY, distanceY, duration);
 if (time >= duration){
 window.clearInterval(timer);
}
 window.scrollTo(newX, newY);
}, 1000 / 60);
};
 // scroller real da página: window por padrão; o <body> (ou container) quando o CSS o torna o que rola
 window.gScrollEl = function(){
 var h = document.documentElement, b = document.body;
 if (b && b.scrollHeight > (b.clientHeight + 1) && h.scrollHeight <= (h.clientHeight + 1)){
 var oy = window.getComputedStyle(b).overflowY;
 if (oy == 'auto' || oy == 'scroll' || oy == 'hidden'){return b;}
}
 return null;
};
 window.gScrollTop = function(){var e = window.gScrollEl();return e ? e.scrollTop : (window.scrollY || window.pageYOffset || 0);};
 window.gScrollSet = function(y, smooth){
 var e = window.gScrollEl();
 if (smooth && ('scrollBehavior' in document.documentElement.style)){
 if (e){e.scrollTo({top:y, behavior:'smooth'});}else{window.scroll({top:y, behavior:'smooth'});}
}else{
 if (e){e.scrollTop = y;}else{window.scroll({top:y, behavior:'auto'});}
}
};
 $(function(){
 
 GLoading.carregar({'ativar':false});
 
 $('body').removeClass('preload');
 
 bindEvents();
 
 // a lista de DDI vive no <body> (dropdownContainer): a lib so fecha no scroll da window,
 // entao repassamos o scroll de qualquer container interno (ex.: .gpc_modal_popup-centro).
 document.addEventListener('scroll', function(evento){
 if(!evento.target || !evento.target.closest || evento.target.closest('.iti--container')){return;}
 if(!document.querySelector('.iti--container .iti__dropdown-content:not(.iti__hide)')){return;}
 window.dispatchEvent(new Event('scroll'));
}, true);
 
 $('.mensagem_fechar').on('click',function(evento){$('.mensagens').removeAttr('style');});
 
 $(document).on('keydown', function(e){
 var tecla = (e.keyCode?e.keyCode:e.which);
 if($('.gm').length){
 var caixa = $('.gm').last().attr('id');
 var caixa_andamento = $('#'+caixa).find('.gmf-andamento');
 if((e.ctrlKey && tecla == 83)){
 e.preventDefault();
 e.stopPropagation();
 if (caixa_andamento.length){
 if (caixa_andamento.attr('caixa_passos_controle') == (caixa_andamento.attr('caixa_passos_quantidade')-1)){$('#'+caixa+' #enviar_formulario_ajax').trigger('click');}
 else{PassosGMF(caixa, 'proximo');}
}else{$('#'+caixa+' #enviar_formulario_ajax').trigger('click');}
 return false;
}else if(tecla == 27){
 e.preventDefault();
 e.stopPropagation();
 if ($('#'+caixa).attr('gm_componente') == 'gsp'){FecharGSP(caixa);}
 else if($('#'+caixa).attr('gm_componente') == 'gmf'){$('#'+caixa+' .gmf-topo-fechar').click();}
 else if($('#'+caixa).attr('gm_componente') == 'guo' || $('#'+caixa).attr('gm_componente') == 'gd'){PulsarGM($('#'+caixa).attr('id'));}
 else if ($('#'+caixa).attr('gm_componente') == 'gmi'){
 
 gmi_caixa['elemento'] = '';
 gmi_caixa_imagem['elemento'] = '';
 gmi_fundo['elemento'] = '';
 
 FecharGM(caixa);
}else{FecharGM(caixa);}
 return false;
}
}else{
 if((e.ctrlKey && tecla == 83)){
 e.preventDefault();
 e.stopPropagation();
 if($('#editar_formulario').length){$('#editar_formulario').trigger('click');}
 else if($('#enviar_formulario').length){$('#enviar_formulario').trigger('click');}
 else if($('.admin_botao-login').length){$('.admin_botao-login').trigger('click');}
 else if($('.admin_botao-esqueci_minha_senha').length){$('.admin_botao-esqueci_minha_senha').trigger('click');}
 return false;
}
}
 if((e.ctrlKey && tecla == 85) || tecla == 123){
 e.preventDefault();
 e.stopPropagation();
 return false;
}
});
 
 $('body').on('click','.botao_evento',function(e){
 
 elementos_botoes_evento[$(this).parent().attr('id')]['conteudo']();
});
 
 $('body').on('click','.link_popup',function(e){
 if($(this).closest('.'+pagina_controle['classe_elemento'])){var elemento = $(this).closest('.'+pagina_controle['classe_elemento']);}
 else{var elemento = $(this).closest('.'+pagina_controle['classe_elemento_antigo']);}
 
 var conteudo = elementos_popup[elemento.attr('id')]['conteudo'];
 if(conteudo == undefined || conteudo == ''){conteudo = '<div></div>';}
 
 gm_quantidade++;
 
 var configuracao ={
 'gm' :{
 'conteudos' :{
 'topo' :{
 'conteudo' :"<div class='gpc_modal_popup-topo-fechar icone-fechar'></div>",
 'estilos' :'',
 'extras' :''
},
 'centro' :{
 'conteudo' :conteudo,
 'estilos' :'',
 'extras' :''
},
 'rodape' :{
 'conteudo' :'<div></div>',
 'estilos' :'',
 'extras' :''
}
},
 'classes' :'gpc_modal',
 'estilos' :elementos_popup[elemento.attr('id')]['estilos'][($(window).width() > 960 ? 'desktop' :'mobile')],
 'extras' :'gpc_id_elemento="'+elemento.attr('id')+'"'
},
 'gm_fundo' :{
 'conteudos' :{'topo' :{'conteudo' :"<div class='gpc_modal_popup-fundo-fechar icone-fechar'></div>"}},
 'classes' :'gpc_modal-fundo',
 'estilos' :'overflow:hidden;',
 'extras' :'gm_fundo_acao="fechar"'
}
};
 
 AbrirGM('gpc_modal_'+gm_quantidade, 'gpc_modal_popup',configuracao);
 
 setTimeout(function(){
 if($('#gpc_modal_'+gm_quantidade+' .'+pagina_controle['classe_elemento']+'.e_slider').length){
 GSlideImage.iniciar();
}
 if($('#gpc_modal_'+gm_quantidade+' .'+pagina_controle['classe_elemento']+'.e_faq').length){
 GAccordion.instalar();
}
 GreatLoader('atualizar');
 GreatFontes(true);
 bindEvents();
},400);
 
 return false;
});
 $('body').on('click','.gpc_modal_popup-topo-fechar, .gpc_modal_popup-fundo-fechar',function(e){FecharGM($('.gpc_modal').last().attr('id'));});
 
 $('body').on('click','.link_interno',function(e){
 if($(this).attr('data-bloco-mobile') !== undefined && $(window).width() < 720){
 var bloco = $(this).attr('data-bloco-mobile');
 if(!$((bloco.substr(0,1) == '#' ? bloco :'#'+bloco)).length){bloco = $(this).attr('data-bloco');}
}else{var bloco = $(this).attr('data-bloco');}
 if(bloco != undefined){
 if($((bloco.substr(0,1) == '#' ? bloco :'#'+bloco)).length){
 var sc = window.gScrollEl ? window.gScrollEl() : null;
 if (sc){
 var bl = $((bloco.substr(0,1) == '#' ? bloco :'#'+bloco))[0];
 var gTopo = (window.gAncoraTopo && window.gAncoraTopo()) || 60;
 var y = sc.scrollTop + (bl.getBoundingClientRect().top - sc.getBoundingClientRect().top) - gTopo;
 window.gScrollSet(y, true);
}else{
 var offset = $((bloco.substr(0,1) == '#' ? bloco :'#'+bloco)).offset();
 var gTopo2 = (window.gAncoraTopo && window.gAncoraTopo()) || 60;
 if ('scrollBehavior' in document.documentElement.style){window.scroll({top:(offset.top-gTopo2), behavior:"smooth"});}
 else{smoothScrollTo(0, (offset.top-gTopo2), 800);}
}
}
}
 return false;
});
 
 $('body').on('click','.link_externo',function(e){
});
 
 
 if(!window.getCrawler()){
 gpages_consent_install(false,".mariadopiercing.com.br");
}
});
 
 window.GreatConsent=(function () {
    'use strict';

    var STYLE = ".site_bloquear{pointer-events:none;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;}.site_borrar{-webkit-filter:blur(2px);filter:blur(2px);pointer-events:none;-ms-touch-action:none;touch-action:none;height:100%;width:100%;position:fixed;}body .gm_fundo{position:absolute;bottom:0;}.icone-fechar{background-repeat:no-repeat;background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiIHdpZHRoPSIyNHB4IiBoZWlnaHQ9IjI0cHgiPjxwYXRoIGQ9Ik0wIDBoMjR2MjRIMFYweiIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0xOSA2LjQxTDE3LjU5IDUgMTIgMTAuNTkgNi40MSA1IDUgNi40MSAxMC41OSAxMiA1IDE3LjU5IDYuNDEgMTkgMTIgMTMuNDEgMTcuNTkgMTkgMTkgMTcuNTkgMTMuNDEgMTIgMTkgNi40MXoiLz48L3N2Zz4=);background-position:center;filter:brightness(52%);}.gpc_modal_popup-fundo-fechar{position:absolute;top:18px;right:18px;padding:14px 19px;color:rgba(255, 255, 255, 0.74);font-size:18px;line-height:18px;text-decoration:none;cursor:pointer;}.gpc_modal_popup-fundo-fechar:hover{color:rgb(255, 255, 255);filter:brightness(86%);}.body_bloquear{width:100%;height:100%;overflow-y:scroll;overflow-x:hidden;position:fixed;top:0;left:0;bottom:0;right:0;}.gm{width:94%;min-width:300px;max-width:600px;overflow:hidden;position:absolute;background-color:rgb(255,255,255);border-radius:2px;-webkit-border-radius:2px;-moz-border-radius:2px;-webkit-box-shadow:0 4px 15px 2px rgba(0,0,0,0.35);box-shadow:0 4px 15px 2px rgba(0,0,0,0.35);margin:0 auto;left:0;right:0;}.gm_efeitos{-webkit-transition:all 100ms ease;-moz-transition:all 100ms ease;-ms-transition:all 100ms ease;-o-transition:all 100ms ease;transition:all 100ms ease;}.gm_esconder{opacity:0;-moz-opacity:0;filter:alpha(opacity=0);-ms-filter:\"alpha(Opacity=0)\";position:fixed;}.gm_fundo{width:100%;height:100%;opacity:0;-moz-opacity:0;filter:alpha(opacity=0);-ms-filter:\"alpha(Opacity=0)\";position:fixed;top:0;left:0;background:rgba(30,41,51,.45);-webkit-transition:all 100ms ease;-moz-transition:all 100ms ease;-ms-transition:all 100ms ease;-o-transition:all 100ms ease;transition:all 100ms ease;}.gm_fundo_ativo{opacity:1;-moz-opacity:1;filter:alpha(opacity=100);-ms-filter:\"alpha(Opacity=100)\";}#gpc-lgpd{min-width:345px;position:fixed;bottom:12px;margin:0 auto;left:0;right:0;z-index:999999999;-webkit-box-shadow:rgb(0 0 0 / 14%) 0px -3px 4px 2px;box-shadow:rgb(0 0 0 / 14%) 0px -3px 4px 2px;max-width:1000px;width:100%;-webkit-box-sizing:border-box;box-sizing:border-box;-webkit-box-shadow:0 3px 17px rgb(0 0 0 / 15%);box-shadow:0 3px 17px rgb(0 0 0 / 15%);border-radius:6px;padding:24px 44px 24px 36px;display:-ms-grid;display:grid;grid-auto-flow:column;grid-gap:12px;-webkit-transition:transform 300ms ease-in-out;-moz-transition:transform 300ms ease-in-out;-ms-transition:transform 300ms ease-in-out;-o-transition:transform 300ms ease-in-out;transition:transform 300ms ease-in-out;font-family:'Roboto',\"Roboto Fallback\",\"Roboto Fallback Android\";font-weight:400;font-style:normal;}body #gpc-lgpd.botoes{-ms-grid-columns:minmax(240px,60%) 360px;grid-template-columns:minmax(240px,1fr) auto;}#gpc-lgpd.botao{-ms-grid-columns:minmax(280px,85%) 140px;grid-template-columns:minmax(280px,85%) 140px;}#gpc-lgpd.posicionar, #gpc-lgpd_editar.posicionar{transform:translateY(calc(100% + 20px));}#gpc-lgpd.posicionado, #gpc-lgpd_editar.posicionado{transform:translateY(0);}#gpc-lgpd_fechar{background-repeat:no-repeat;background-image:url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiIHdpZHRoPSIyNHB4IiBoZWlnaHQ9IjI0cHgiPjxwYXRoIGQ9Ik0wIDBoMjR2MjRIMFYweiIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0xOSA2LjQxTDE3LjU5IDUgMTIgMTAuNTkgNi40MSA1IDUgNi40MSAxMC41OSAxMiA1IDE3LjU5IDYuNDEgMTkgMTIgMTMuNDEgMTcuNTkgMTkgMTkgMTcuNTkgMTMuNDEgMTIgMTkgNi40MXoiLz48L3N2Zz4=);-webkit-filter:invert(30%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(100%) contrast(100%);filter:invert(30%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(100%) contrast(100%);background-position:center;background-size:20px;position:absolute;top:0;bottom:0;margin:auto 0;right:8px;border-radius:50%;width:16px;height:16px;padding:8px;cursor:pointer;-webkit-box-sizing:content-box;-moz-box-sizing:content-box;box-sizing:content-box;}#gpc-lgpd_fechar:hover{-webkit-filter:invert(50%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(100%) contrast(100%);filter:invert(50%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(100%) contrast(100%);}#gpc-lgpd_editar{cursor:pointer;z-index:10000;position:fixed;background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAQAAABKfvVzAAAByklEQVQ4Eb3BTWgNABwA8P+e7dl8rfmKmby5eFs+FhdCEkmLcFg5PJF2J+JCe7U4zBYTvcSUk1COIkR6K0o+WhGRZ8vCVk9OOP3M7W223Px+8b9p0OaOgj8G3NMmHRMxz22fdGm2KEaos1WXQXfUxnjM0qJC0gb7ZWXtt1FS0m5zYnzSzhuS1yMr67K8YTnpGI+ENkXH1cUIdVKSERY6rigrEaOZ5Jq8ekl7PPbToIJfHmlVrl7eDeVRSre8Ko3eua1ZZYxQqdk9rzSo0utclHJWjbW+ykRIa3fTTe3SEfb5YrkaHTGa6Qq2SuhQ1C0jo1tRh4QWBVNiLJ0uROjUa4EKTZabZIFenRGuOhajSRi0WKMhtRq88Vyfl+rVGtJopbcxmoU+RsjKRXhqb4xwwP0IOdkIw+ZGKas8iXBFq2rfIrTarsJ3VTJ6IvRZGqUs8SzCGQdM9iPCYacjPLJLwjTzFU2NUmYoKnPImQhvNFnmo6TVPjvlqPcOxlheWGGtD8qckItw3QVlUo44aU38zREtyry2zUyfrVftoQd2SkmZGhOxwwfTbPbFFhX2uKtfQSYmpsct5dYZcMmq+DflLkpFmO2kfpviv/sNpOGFaovzfSwAAAAASUVORK5CYII=);background-position:center center;background-repeat:no-repeat;width:24px;height:24px;padding:8px;border-radius:24px;-webkit-box-shadow:rgb(0 0 0 / 9%) 0px 1px 4px 2px;box-shadow:rgb(0 0 0 / 9%) 0px 1px 4px 2px;bottom:12px;left:12px;-webkit-transition:transform 300ms ease-in-out;-moz-transition:transform 300ms ease-in-out;-ms-transition:transform 300ms ease-in-out;-o-transition:transform 300ms ease-in-out;transition:transform 300ms ease-in-out;}#gpc-lgpd_editar.gpc-lgpd-cor_ffffff{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAQAAABKfvVzAAABrUlEQVQ4Eb3BO0gUAAAA0Hend2laYj/KD50tnVImuRQWEUWIFNUgNJwU4m4UtiQeSA6mpFGIlEFTVOAYSkYhJxREH4TCKDyVRFO4aKom48bzE029578r12ZY0pIlM0a0iVrTdkO+6lZnp7QStbrNGlZkVZvVCwk7olFcXKOjwsLO2WoNUbctSBgQF3dPwqI+UasKapPSqkRaiYgwSrVKiQtaJstDCWXCGrz0y6yk30Y1yVYm4bFsGXol5Krw2ZA6OdJy1BnxQblcY27JcFOhGt/EENVu0KB2UVwwr1KhTstskFQrqFNKr5iYXimdguolrbdCl350GVMspEqlLMXGdOGBq5YJmrVLhQVFyk14a9x7ZYosqLDfJ8uUmkJcH147L63ZM/SJY9E2Gaq9wn1NCnxHk1NCfsgVM4Bxe2TY7Q16NFvnJy67gVFnBeXbISVPho1SAi7pwYQqe00JO2DOdVd8cdEK7+xTY1LANX14pF9ARIsOB62iRb2Aj07aZM5hBV547oyIiDxrOm1SvuPmnRDS4KlpSTF/MeCJbIfMuKvaP8h2RwRbdJh2zH/3B4cUd2pn4P2sAAAAAElFTkSuQmCC);}#gpc-lgpd_texto{font-size:15px;line-height:20px;text-align:left;margin:auto auto auto 0;justify-self:start;-ms-grid-column:1;-ms-grid-column-span:1;grid-column:1 / 2;-webkit-box-sizing:content-box;-moz-box-sizing:content-box;box-sizing:content-box;}#gpc-lgpd_botoes{margin:auto 0 auto auto;justify-self:end;-ms-grid-column:2;grid-column:2 / 2;text-align:center;display:-webkit-box;display:-ms-flexbox;display:flex;-webkit-box-align:center;-ms-flex-align:center;align-items:center;-webkit-box-pack:end;-ms-flex-pack:end;justify-content:flex-end;-ms-flex-wrap:wrap;flex-wrap:wrap;row-gap:8px;}.gpc-lgpd_botoes-botao{padding:12px 16px;border-radius:3px;cursor:pointer;font-size:14px;float:left;-webkit-box-sizing:content-box;-moz-box-sizing:content-box;box-sizing:content-box;white-space:nowrap;}#gpc-lgpd_botoes-configurar{opacity:0.6;}#gpc-lgpd_botoes-configurar:hover{opacity:1;}#gpc-lgpd_botoes-rejeitar{position:relative;margin-right:8px;}#gpc-lgpd_botoes-rejeitar::before{content:'';position:absolute;left:0;top:50%;margin-top:-8px;width:1px;height:16px;background:color-mix(in srgb, currentColor 30%, transparent);}#gpc-lgpd_botoes-rejeitar:hover{opacity:0.7;}#gpc-lgpd_botoes-confirmar{font-weight:bold;}.gpc-lgpd-cor_000000{background-color:#000000;}.gpc-lgpd-cor_ffffff{background-color:#ffffff;}.gpc-lgpd-cor_727272{background-color:#727272;}.gpc-lgpd-cor_aab7b8{background-color:#aab7b8;}.gpc-lgpd-cor_4c5661{background-color:#4c5661;}.gpc-lgpd-cor_ae855a{background-color:#ae855a;}.gpc-lgpd-cor_f55142{background-color:#f55142;}.gpc-lgpd-cor_fa873e{background-color:#fa873e;}.gpc-lgpd-cor_ffd719{background-color:#ffd719;}.gpc-lgpd-cor_bede34{background-color:#bede34;}.gpc-lgpd-cor_29c287{background-color:#29c287;}.gpc-lgpd-cor_42b5b1{background-color:#42b5b1;}.gpc-lgpd-cor_007ac1{background-color:#007ac1;}.gpc-lgpd-cor_6e60bb{background-color:#6e60bb;}.gpc-lgpd-cor_cd6fce{background-color:#cd6fce;}.gpc-lgpd-cor_ffabff{background-color:#ffabff;}.gpc-lgpd-cor_42b5b1 #gpc-lgpd_botoes-confirmar, .gpc-lgpd-cor_007ac1 #gpc-lgpd_botoes-confirmar, .gpc-lgpd-cor_6e60bb #gpc-lgpd_botoes-confirmar, .gpc-lgpd-cor_cd6fce #gpc-lgpd_botoes-confirmar, .gpc-lgpd-cor_ffabff #gpc-lgpd_botoes-confirmar{background:#f55142;}.gpc-lgpd-cor_42b5b1 #gpc-lgpd_botoes-confirmar:hover, .gpc-lgpd-cor_007ac1 #gpc-lgpd_botoes-confirmar:hover, .gpc-lgpd-cor_6e60bb #gpc-lgpd_botoes-confirmar:hover, .gpc-lgpd-cor_cd6fce #gpc-lgpd_botoes-confirmar:hover, .gpc-lgpd-cor_ffabff #gpc-lgpd_botoes-confirmar:hover{background:#ff6051;}.gpc-lgpd-cor_000000 #gpc-lgpd_texto, .gpc-lgpd-cor_000000 #gpc-lgpd_botoes-rejeitar, .gpc-lgpd-cor_000000 #gpc-lgpd_botoes-configurar, .gpc-lgpd-cor_000000 #gpc-lgpd_texto a, .gpc-lgpd-cor_000000 #gpc-lgpd_texto a:visited, .gpc-lgpd-cor_000000 #gpc-lgpd_texto a:link, .gpc-lgpd-cor_000000 #gpc-lgpd_texto a:hover, .gpc-lgpd-cor_727272 #gpc-lgpd_texto, .gpc-lgpd-cor_727272 #gpc-lgpd_botoes-rejeitar, .gpc-lgpd-cor_727272 #gpc-lgpd_botoes-configurar, .gpc-lgpd-cor_727272 #gpc-lgpd_texto a, .gpc-lgpd-cor_727272 #gpc-lgpd_texto a:visited, .gpc-lgpd-cor_727272 #gpc-lgpd_texto a:link, .gpc-lgpd-cor_727272 #gpc-lgpd_texto a:hover, .gpc-lgpd-cor_4c5661 #gpc-lgpd_texto, .gpc-lgpd-cor_4c5661 #gpc-lgpd_botoes-rejeitar, .gpc-lgpd-cor_4c5661 #gpc-lgpd_botoes-configurar, .gpc-lgpd-cor_4c5661 #gpc-lgpd_texto a, .gpc-lgpd-cor_4c5661 #gpc-lgpd_texto a:visited, .gpc-lgpd-cor_4c5661 #gpc-lgpd_texto a:link, .gpc-lgpd-cor_4c5661 #gpc-lgpd_texto a:hover{color:rgba(255,255,255,0.87);}.gpc-lgpd-cor_cd6fce #gpc-lgpd_texto, .gpc-lgpd-cor_cd6fce #gpc-lgpd_botoes-rejeitar, .gpc-lgpd-cor_cd6fce #gpc-lgpd_botoes-configurar, .gpc-lgpd-cor_cd6fce #gpc-lgpd_texto a, .gpc-lgpd-cor_cd6fce #gpc-lgpd_texto a:visited, .gpc-lgpd-cor_cd6fce #gpc-lgpd_texto a:link, .gpc-lgpd-cor_cd6fce #gpc-lgpd_texto a:hover, .gpc-lgpd-cor_ffabff #gpc-lgpd_texto, .gpc-lgpd-cor_ffabff #gpc-lgpd_botoes-rejeitar, .gpc-lgpd-cor_ffabff #gpc-lgpd_botoes-configurar, .gpc-lgpd-cor_ffabff #gpc-lgpd_texto a, .gpc-lgpd-cor_ffabff #gpc-lgpd_texto a:visited, .gpc-lgpd-cor_ffabff #gpc-lgpd_texto a:link, .gpc-lgpd-cor_ffabff #gpc-lgpd_texto a:hover, .gpc-lgpd-cor_ffffff #gpc-lgpd_texto, .gpc-lgpd-cor_ffffff #gpc-lgpd_botoes-rejeitar, .gpc-lgpd-cor_ffffff #gpc-lgpd_botoes-configurar, .gpc-lgpd-cor_ffffff #gpc-lgpd_texto a, .gpc-lgpd-cor_ffffff #gpc-lgpd_texto a:visited, .gpc-lgpd-cor_ffffff #gpc-lgpd_texto a:link, .gpc-lgpd-cor_ffffff #gpc-lgpd_texto a:hover, .gpc-lgpd-cor_aab7b8 #gpc-lgpd_texto, .gpc-lgpd-cor_aab7b8 #gpc-lgpd_botoes-rejeitar, .gpc-lgpd-cor_aab7b8 #gpc-lgpd_botoes-configurar, .gpc-lgpd-cor_aab7b8 #gpc-lgpd_texto a, .gpc-lgpd-cor_aab7b8 #gpc-lgpd_texto a:visited, .gpc-lgpd-cor_aab7b8 #gpc-lgpd_texto a:link, .gpc-lgpd-cor_aab7b8 #gpc-lgpd_texto a:hover{color:rgb(0,0,0,0.87);}.gpc-lgpd-cor_ffffff #gpc-lgpd_botoes-confirmar, .gpc-lgpd-cor_727272 #gpc-lgpd_botoes-confirmar, .gpc-lgpd-cor_aab7b8 #gpc-lgpd_botoes-confirmar, .gpc-lgpd-cor_4c5661 #gpc-lgpd_botoes-confirmar, .gpc-lgpd-cor_000000 #gpc-lgpd_botoes-confirmar{color:#fff;background:rgb(1,120,230);}.gpc-lgpd-cor_ffffff #gpc-lgpd_botoes-confirmar:hover, .gpc-lgpd-cor_727272 #gpc-lgpd_botoes-confirmar:hover, .gpc-lgpd-cor_aab7b8 #gpc-lgpd_botoes-confirmar:hover, .gpc-lgpd-cor_4c5661 #gpc-lgpd_botoes-confirmar:hover, .gpc-lgpd-cor_000000 #gpc-lgpd_botoes-confirmar:hover{background:rgb(0,149,255);}.gm_lgpd{font-family:'Roboto',\"Roboto Fallback\",\"Roboto Fallback Android\";font-weight:400;font-style:normal;}.gpc_modal_popup_lgpd-topo-fechar{position:absolute;top:8px;padding:14px 14px;color:rgba(0,0,0,0.54);font-size:20px;line-height:18px;text-decoration:none;right:8px;cursor:pointer;z-index:1000;height:14px;width:14px;}.gpc_modal_popup_lgpd-centro{float:left;width:100%;-webkit-box-sizing:border-box;box-sizing:border-box;padding:24px;}#gpc_modal_lgpd-titulo{float:left;width:100%;margin-bottom:36px}.gpc_modal_lgpd-titulo-titulo{font-size:18px;font-weight:bold;line-height:1.4;margin-bottom:4px;color:rgba(0,0,0,.84);}.gpc_modal_lgpd-titulo-texto{font-size:13px;line-height:1.4;}.gpc_modal_lgpd-opcoes{float:left;width:100%;margin-bottom:24px;}.gpc_modal_lgpd-opcoes-protecao{float:left;width:100%;margin-bottom:8px;line-height:1.4}.gpc_modal_lgpd-opcoes-titulo{font-size:14px;color:rgba(0,0,0,.84);font-weight:bold;}.gpc_modal_lgpd-opcoes-aviso{font-size:12px;margin-top:2px;float:right;color:rgba(0,0,0,.52);font-weight:bold;}.gpc_modal_lgpd-opcoes-texto{font-size:13px;line-height:1.4;color:rgba(0,0,0,.68);padding:0 48px 0 0;}.gpc_modal_lgpd-opcoes-selecao{float:right;position:relative;display:block;height:10px;margin-left:2px;width:32px;background:#898989;-webkit-border-radius:100px;border-radius:100px;cursor:pointer;-webkit-transition:all 0.4s ease;-o-transition:all 0.4s ease;transition:all 0.4s ease;margin-right:12px;margin-top:8px;}.gpc_modal_lgpd-opcoes-selecao:before{position:absolute;left:-2px;top:-4px;display:block;width:18px;height:18px;-webkit-border-radius:100px;border-radius:100px;background:#fff;-webkit-box-shadow:0 2px 4px rgba(0,0,0,0.4);box-shadow:0 2px 4px rgba(0,0,0,0.4);content:'';-webkit-transition:all 0.4s ease;-o-transition:all 0.4s ease;transition:all 0.4s ease;}.gpc_modal_lgpd-opcoes-selecao_selecionado{background:#6DBEB7;}.gpc_modal_lgpd-opcoes-selecao_selecionado:before{left:20px;background:#009688;}#gpc_modal_lgpd-confirmar{text-align:center;cursor:pointer;margin-top:8px;padding:12px 24px;float:right;font-size:14px;line-height:14px;border-radius:3px;color:#fff;background:#2196F3;}#gpc_modal_lgpd-confirmar:hover{background:#1A77C9;}@media all and (max-width:980px){#gpc-lgpd{width:98%;}}@media all and (max-width:750px){#gpc-lgpd{width:96%;}#gpc-lgpd.botoes, #gpc-lgpd.botao{-ms-grid-columns:minmax(280px,100%);grid-template-columns:minmax(280px,100%);padding:24px 16px;grid-row-gap:24px;}#gpc-lgpd_texto{-ms-grid-column:1;grid-column:1 / 1;-ms-grid-row:1;-ms-grid-row-span:1;grid-row:1 / 2;margin:auto;text-align:center;}#gpc-lgpd_botoes{-ms-grid-column:1;grid-column:1 / 1;-ms-grid-row:2;grid-row:2 / 2;}#gpc-lgpd_botoes{-webkit-box-pack:center;-ms-flex-pack:center;justify-content:center;}.gpc-lgpd_botoes-botao{padding:12px 10px;font-size:13px;}#gpc-lgpd_fechar{top:4px;right:4px;bottom:initial;}}.gtt_caixa{position:absolute;display:block;float:left;z-index:999999;opacity:0.92;-moz-opacity:0.92;filter:alpha(opacity=92);-ms-filter:\"alpha(Opacity=92)\";}.gtt_caixa .gtt_caixa-seta{position:absolute;content:'';float:left;border:5px solid transparent;}.gtt_caixa .gtt_caixa-conteudo{float:left;padding:4px 7px;font-size:12px;line-height:12px;max-width:184px;height:auto;white-space:normal;text-align:left;background-color:#323232;color:#fff;border-radius:4px;-webkit-border-radius:4px; font-family:'Roboto',\"Roboto Fallback\",\"Roboto Fallback Android\",sans-serif;font-weight:400;font-style:normal;}.gtt_caixa.gtt_caixa-direita .gtt_caixa-seta {border-right-color:#323232;}html.gpc-lgpd-scroll-lock{overflow:hidden;}.gm_fundo.gpc-lgpd-backdrop-blur{position:fixed;-webkit-backdrop-filter:blur(2px);backdrop-filter:blur(2px);}";
    var COOKIE_NAME = 'gpages_cookies';
    var COLORS = ['000000', 'ffffff', '727272', 'aab7b8', '4c5661', 'ae855a', 'f55142', 'fa873e', 'ffd719', 'bede34', '29c287', '42b5b1', '007ac1', '6e60bb', 'cd6fce', 'ffabff'];
    var TEXTS = {
        pt: {
            accept: 'Entendi e aceito',
            acceptNotice: 'Ok, entendi',
            reject: 'Rejeitar',
            configure: 'Configurar',
            preferences: 'Preferências de cookies',
            modalTitle: 'Configurações de cookies',
            modalText: 'Você pode escolher quais cookies quer aceitar',
            modalConfirm: 'Confirmar configurações',
            policy: 'Ao navegar nesse site, você está ciente do nosso {link}.',
            policyLink: 'Aviso de Privacidade',
            options: {
                o: { title: 'Cookies obrigatórios', text: 'Eles são cookies para garantir o funcionamento adequado do site.', notice: 'Sempre ativo' },
                e: { title: 'Cookies de estatísticas', text: 'São usados para coletar informações para exibir conteúdos específicos para um navegador em particular ao criar diferentes grupos-alvo.' },
                m: { title: 'Cookies de marketing', text: 'Eles são usados para coletar informações para exibir publicidade ou conteúdos específicos para um navegador em particular ao criar diferentes grupos-alvo.' }
            }
        },
        en: {
            accept: 'I understand and accept',
            acceptNotice: 'Ok, got it',
            reject: 'Reject',
            configure: 'Customize',
            preferences: 'Cookie preferences',
            modalTitle: 'Cookie settings',
            modalText: 'You can choose which cookies you want to accept',
            modalConfirm: 'Confirm settings',
            policy: 'By browsing this site, you acknowledge our {link}.',
            policyLink: 'Privacy Notice',
            options: {
                o: { title: 'Required cookies', text: 'These cookies ensure the proper functioning of the site.', notice: 'Always active' },
                e: { title: 'Statistics cookies', text: 'They are used to collect information to display specific content for a particular browser by creating different target groups.' },
                m: { title: 'Marketing cookies', text: 'They are used to collect information to display advertising or specific content for a particular browser by creating different target groups.' }
            }
        },
        es: {
            accept: 'Entiendo y acepto',
            acceptNotice: 'Ok, entendido',
            reject: 'Rechazar',
            configure: 'Configurar',
            preferences: 'Preferencias de cookies',
            modalTitle: 'Configuración de cookies',
            modalText: 'Puedes elegir qué cookies quieres aceptar',
            modalConfirm: 'Confirmar configuración',
            policy: 'Al navegar por este sitio, usted está al tanto de nuestro {link}.',
            policyLink: 'Aviso de Privacidad',
            options: {
                o: { title: 'Cookies obligatorias', text: 'Son cookies que garantizan el funcionamiento adecuado del sitio.', notice: 'Siempre activo' },
                e: { title: 'Cookies de estadísticas', text: 'Se utilizan para recopilar información y mostrar contenidos específicos para un navegador en particular al crear diferentes grupos objetivo.' },
                m: { title: 'Cookies de marketing', text: 'Se utilizan para recopilar información y mostrar publicidad o contenidos específicos para un navegador en particular al crear diferentes grupos objetivo.' }
            }
        }
    };

    var settings = null;
    var texts = null;
    var modal = null;
    var tooltip = null;
    var pendingScripts = [];
    var pendingStyles = [];
    var loadingScripts = false;
    var loadingStyles = false;

    function createNode(tag, id, className, text) {
        var node = document.createElement(tag);
        if (id) { node.id = id; }
        if (className) { node.className = className; }
        if (text) { node.textContent = text; }
        return node;
    }

    function readPreferences() {
        var cookies = document.cookie.split(';');
        for (var i = 0; i < cookies.length; i++) {
            var cookie = cookies[i].trim();
            if (cookie.indexOf(COOKIE_NAME + '=') === 0) { return cookie.substring(COOKIE_NAME.length + 1); }
        }
        return null;
    }

    function savePreferences(value) {
        var expires = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toUTCString();
        document.cookie = COOKIE_NAME + '=' + value + ';Expires=' + expires + ';Path=/;' + (settings.cookieDomain ? ' Domain=' + settings.cookieDomain : '');
    }

    function pageScrollElement() {
        var html = document.documentElement;
        var body = document.body;
        if (body.scrollHeight > body.clientHeight + 1 && html.scrollHeight <= html.clientHeight + 1) {
            var overflowY = window.getComputedStyle(body).overflowY;
            if (overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'hidden') { return body; }
        }
        return null;
    }

    function readScroll() {
        var element = pageScrollElement();
        return element ? element.scrollTop : (window.scrollY || window.pageYOffset || 0);
    }

    function positionBanner() {
        var element = document.getElementById('gpc-lgpd') || document.getElementById('gpc-lgpd_editar');
        if (element) {
            element.classList.add('posicionado');
            element.classList.remove('posicionar');
        }
    }

    function hideTooltip() {
        if (tooltip) {
            tooltip.remove();
            tooltip = null;
        }
    }

    function showReopenButton() {
        if (!document.getElementById('gpc-lgpd_editar')) {
            var button = createNode('div', 'gpc-lgpd_editar', 'posicionar gpc-lgpd-cor_' + settings.color + (settings.blocked ? ' site_bloquear' : ''));
            document.body.appendChild(button);
            button.addEventListener('pointerenter', function (event) {
                if (event.pointerType !== 'mouse' || tooltip) { return; }
                tooltip = createNode('div', '', 'gtt_caixa gtt_caixa-direita');
                var arrow = createNode('span', '', 'gtt_caixa-seta');
                tooltip.appendChild(arrow);
                tooltip.appendChild(createNode('span', '', 'gtt_caixa-conteudo', texts.preferences));
                document.body.appendChild(tooltip);
                var rect = button.getBoundingClientRect();
                var height = parseFloat(getComputedStyle(tooltip).height);
                if (document.getElementById('gpc-menu')) {
                    tooltip.style.zIndex = 10000000000000;
                    arrow.style.zIndex = 10000000000000;
                }
                tooltip.style.top = (window.scrollY + rect.top + button.offsetHeight / 2 - height / 2) + 'px';
                tooltip.style.left = (rect.left + button.offsetWidth + 10) + 'px';
                arrow.style.left = '-10px';
                arrow.style.top = (height / 2 - 5) + 'px';
            });
            button.addEventListener('pointerleave', hideTooltip);
            button.addEventListener('click', hideTooltip);
            setTimeout(function () { button.addEventListener('click', openModal); }, 300);
        }
        setTimeout(positionBanner, 200);
    }

    function loadNextScript() {
        var marker = pendingScripts.shift();
        if (!marker) {
            loadingScripts = false;
            return;
        }
        var script = document.createElement('script');
        for (var i = 0; i < marker.attributes.length; i++) {
            var name = marker.attributes[i].name;
            if (name !== 'href' && name !== 'async' && name !== 'class') { script.setAttribute(name, marker.attributes[i].value); }
        }
        script.src = marker.getAttribute('href');
        script.type = 'text/javascript';
        script.defer = true;
        var next = function () {
            marker.remove();
            loadNextScript();
        };
        script.addEventListener('load', next);
        script.addEventListener('error', next);
        document.body.appendChild(script);
    }

    function loadNextStyle() {
        var marker = pendingStyles.shift();
        if (!marker) {
            loadingStyles = false;
            return;
        }
        var link = document.createElement('link');
        for (var i = 0; i < marker.attributes.length; i++) {
            var name = marker.attributes[i].name;
            if (name !== 'rel' && name !== 'class') { link.setAttribute(name.replace('gle_', ''), marker.attributes[i].value); }
        }
        var next = function () {
            marker.remove();
            loadNextStyle();
        };
        link.addEventListener('load', next);
        link.addEventListener('error', next);
        document.body.appendChild(link);
    }

    function installCategories(ids, afterAccept) {
        ids.forEach(function (id) {
            var entries = id === 'e' ? settings.statistics : settings.marketing;
            if (!entries.length) { return; }
            var styleMarkers = document.querySelectorAll('.gle_css_' + id);
            var scriptMarkers = document.querySelectorAll('.gle_scripts_' + id);
            if (window.GreatLoader) {
                Array.prototype.forEach.call(styleMarkers, function (marker) {
                    marker.classList.remove('gle_css_' + id);
                    marker.classList.add('gle_css');
                });
                Array.prototype.forEach.call(scriptMarkers, function (marker) {
                    marker.classList.remove('gle_scripts_' + id);
                    marker.classList.add('gle_scripts');
                });
            } else {
                pendingStyles.push.apply(pendingStyles, styleMarkers);
                pendingScripts.push.apply(pendingScripts, scriptMarkers);
            }
            entries.forEach(function (entry) {
                if (entry.html) {
                    var container = document.createElement('div');
                    container.innerHTML = entry.html;
                    document.body.appendChild(container);
                }
                setTimeout(function () {
                    (entry.js_interno || []).forEach(function (fn) {
                        var script = document.createElement('script');
                        script.textContent = fn.toString().slice(11, -1);
                        document.body.appendChild(script);
                    });
                }, 50);
            });
        });
        if (window.GreatLoader) {
            if (afterAccept) { window.GreatLoader('atualizar'); }
            return;
        }
        if (!loadingScripts) {
            loadingScripts = true;
            setTimeout(loadNextScript, 20);
        }
        if (!loadingStyles) {
            loadingStyles = true;
            setTimeout(loadNextStyle, 30);
        }
    }

    function positionModal() {
        var box = modal.box;
        var viewportHeight = document.documentElement.clientHeight;
        var scroll = document.querySelectorAll('.gm').length > 1 ? 0 : readScroll();
        var height = 0;
        for (var i = 0; i < box.children.length; i++) {
            var style = getComputedStyle(box.children[i]);
            height += box.children[i].offsetHeight + parseFloat(style.marginTop) + parseFloat(style.marginBottom);
        }
        box.classList.add('gm_efeitos');
        setTimeout(function () {
            if (height >= viewportHeight) {
                box.style.top = (scroll + 10) + 'px';
            } else {
                box.style.top = ((viewportHeight - height) / 2 + scroll) + 'px';
                box.style.bottom = 'initial';
            }
            box.classList.remove('gm_esconder');
        }, 25);
    }

    function closeModal() {
        if (modal.closing) { return; }
        var current = modal;
        current.closing = true;
        window.removeEventListener('resize', positionModal);
        document.removeEventListener('keydown', handleKeydown, true);
        current.box.classList.add('gm_efeitos');
        current.box.style.top = (document.documentElement.clientHeight + readScroll()) + 'px';
        setTimeout(function () { current.backdrop.classList.remove('gm_fundo_ativo'); }, 100);
        setTimeout(function () {
            if (document.querySelectorAll('.gm_fundo').length === 1) {
                var site = document.getElementById('site');
                if (site) {
                    site.classList.remove('site_borrar');
                    site.removeAttribute('style');
                    document.body.classList.remove('body_bloquear');
                } else {
                    document.documentElement.classList.remove('gpc-lgpd-scroll-lock');
                }
                var scrollElement = pageScrollElement();
                if (scrollElement) {
                    scrollElement.scrollTop = current.savedScroll;
                } else {
                    window.scroll({ top: current.savedScroll, behavior: 'auto' });
                }
            }
            current.box.remove();
            current.backdrop.remove();
            modal = null;
        }, 200);
    }

    function dismissModal() {
        closeModal();
        positionBanner();
    }

    function handleKeydown(event) {
        var layers = document.querySelectorAll('.gm');
        if (event.key === 'Escape' && layers[layers.length - 1] === modal.box) {
            event.preventDefault();
            event.stopPropagation();
            dismissModal();
        }
    }

    function openModal() {
        if (modal) { return; }
        var cookie = (readPreferences() || 'o:1&e:0&m:0').split('&');
        var initial = { e: cookie.indexOf('e:1') !== -1, m: cookie.indexOf('m:1') !== -1 };
        window.gm_quantidade = (window.gm_quantidade || 0) + 1;
        var layer = window.gm_quantidade;
        var hasMenu = document.getElementById('gpc-menu') !== null;
        var backdropIndex = (hasMenu ? 999999999999902 : 999) + layer;
        var boxIndex = (hasMenu ? 999999999999903 : 1000) + layer;
        var lockPage = !document.querySelector('.gm');
        var site = document.getElementById('site');
        var savedScroll = readScroll();
        var viewportHeight = document.documentElement.clientHeight;

        var backdrop = createNode('div', 'gpc_modal_lgpd-fundo', 'gm_fundo gpc_modal_lgpd_' + layer + ' gpc_modal_lgpd-fundo gm_fundo_ativo');
        backdrop.setAttribute('style', 'z-index:' + backdropIndex + ';overflow:hidden;');
        var backdropTop = createNode('div', '', 'gpc_modal_popup_lgpd_fundo-topo');
        backdropTop.appendChild(createNode('div', 'gpc_modal_popup-fundo-fechar', 'gpc_modal_popup-fundo-fechar gpc_modal_popup-fechar icone-fechar'));
        backdrop.appendChild(backdropTop);
        document.body.appendChild(backdrop);

        if (lockPage) {
            if (site) {
                document.body.classList.add('body_bloquear');
                site.classList.add('site_borrar');
                var siteStyle = getComputedStyle(site);
                var siteHeight = site.getBoundingClientRect().height - (parseFloat(siteStyle.borderTopWidth) + parseFloat(siteStyle.paddingTop) + parseFloat(siteStyle.paddingBottom) + parseFloat(siteStyle.borderBottomWidth));
                site.style.top = -savedScroll + 'px';
                site.style.height = (siteHeight + savedScroll) + 'px';
            } else {
                document.documentElement.classList.add('gpc-lgpd-scroll-lock');
                backdrop.classList.add('gpc-lgpd-backdrop-blur');
            }
        }

        var box = createNode('div', 'gpc_modal_lgpd_' + layer, 'gm gm_esconder gm_lgpd');
        box.setAttribute('style', 'z-index:' + boxIndex + ';top:' + viewportHeight + 'px;max-width:420px;');
        var boxTop = createNode('div', '', 'gpc_modal_popup_lgpd-topo');
        boxTop.appendChild(createNode('div', 'gpc_modal_popup_lgpd-topo-fechar', 'gpc_modal_popup_lgpd-topo-fechar gpc_modal_popup-fechar icone-fechar'));
        var boxCenter = createNode('div', '', 'gpc_modal_popup_lgpd-centro');
        var title = createNode('div', 'gpc_modal_lgpd-titulo');
        title.appendChild(createNode('div', '', 'gpc_modal_lgpd-titulo-titulo', texts.modalTitle));
        title.appendChild(createNode('div', '', 'gpc_modal_lgpd-titulo-texto', texts.modalText));
        boxCenter.appendChild(title);
        var toggles = {};
        ['o', 'e', 'm'].forEach(function (id) {
            var option = texts.options[id];
            var block = createNode('div', '', 'gpc_modal_lgpd-opcoes');
            var protection = createNode('div', '', 'gpc_modal_lgpd-opcoes-protecao');
            protection.appendChild(createNode('span', '', 'gpc_modal_lgpd-opcoes-titulo', option.title));
            if (id === 'o') {
                protection.appendChild(createNode('span', '', 'gpc_modal_lgpd-opcoes-aviso', option.notice));
            } else {
                toggles[id] = createNode('span', '', 'gpc_modal_lgpd-opcoes-selecao' + (initial[id] ? ' gpc_modal_lgpd-opcoes-selecao_selecionado' : ''));
                toggles[id].setAttribute('data-category', id);
                toggles[id].appendChild(createNode('span', '', 'marcador'));
                protection.appendChild(toggles[id]);
            }
            block.appendChild(protection);
            block.appendChild(createNode('div', '', 'gpc_modal_lgpd-opcoes-texto', option.text));
            boxCenter.appendChild(block);
        });
        var confirmButton = createNode('div', 'gpc_modal_lgpd-confirmar', '', texts.modalConfirm);
        boxCenter.appendChild(confirmButton);
        box.appendChild(boxTop);
        box.appendChild(boxCenter);
        document.body.appendChild(box);

        modal = { box: box, backdrop: backdrop, savedScroll: savedScroll, initial: initial, closing: false };

        var banner = document.getElementById('gpc-lgpd') || document.getElementById('gpc-lgpd_editar');
        banner.classList.add('posicionar');
        banner.classList.remove('posicionado');

        window.addEventListener('resize', positionModal);
        document.addEventListener('keydown', handleKeydown, true);
        setTimeout(positionModal, 150);

        ['e', 'm'].forEach(function (id) {
            toggles[id].addEventListener('click', function () {
                toggles[id].classList.toggle('gpc_modal_lgpd-opcoes-selecao_selecionado');
            });
        });
        boxTop.firstChild.addEventListener('click', dismissModal);
        backdrop.addEventListener('click', dismissModal);

        confirmButton.addEventListener('click', function () {
            if (modal.closing) { return; }
            var next = {
                e: toggles.e.classList.contains('gpc_modal_lgpd-opcoes-selecao_selecionado'),
                m: toggles.m.classList.contains('gpc_modal_lgpd-opcoes-selecao_selecionado')
            };
            savePreferences('o:1&e:' + (next.e ? 1 : 0) + '&m:' + (next.m ? 1 : 0));
            closeModal();
            var bar = document.getElementById('gpc-lgpd');
            if (bar) {
                bar.remove();
                showReopenButton();
            }
            positionBanner();
            if ((initial.e && !next.e) || (initial.m && !next.m)) {
                var cookies = document.cookie.split(';');
                for (var i = 0; i < cookies.length; i++) {
                    var name = cookies[i].trim().split('=')[0];
                    if (name.indexOf('gpages_') === -1) {
                        document.cookie = name + '=;Expires=Thu, 01 Jan 1970 00:00:01 GMT;Path=/;' + (settings.cookieDomain ? ' Domain=' + settings.cookieDomain : '');
                    }
                }
                setTimeout(function () { location.reload(); }, 100);
                return;
            }
            var accepted = [];
            if (next.e && !initial.e) { accepted.push('e'); }
            if (next.m && !initial.m) { accepted.push('m'); }
            if (accepted.length) { installCategories(accepted, true); }
        });
    }

    return {
        install: function (config) {
            var type = Number(config.type);
            if (!config.enabled || (type !== 1 && type !== 2)) { return; }
            var color = String(config.color).toLowerCase();
            var language = (navigator.language || navigator.userLanguage || 'en').toLowerCase().substr(0, 2);
            texts = TEXTS[language] || TEXTS.en;
            settings = {
                type: type,
                color: COLORS.indexOf(color) === -1 ? 'ffffff' : color,
                cookieDomain: config.cookieDomain,
                blocked: config.blocked,
                statistics: config.statistics,
                marketing: config.marketing
            };

            var style = document.createElement('style');
            style.id = 'gpc-lgpd-style';
            style.textContent = STYLE;
            document.head.appendChild(style);

            var cookie = readPreferences();
            if (cookie !== null) {
                if (type === 2) {
                    showReopenButton();
                    var saved = cookie.split('&');
                    installCategories(['e', 'm'].filter(function (id) { return saved.indexOf(id + ':1') !== -1; }), false);
                }
                setTimeout(positionBanner, 500);
                return;
            }

            var barText = String(config.text).split('\n').join('<br>').split('\t').join('<br>').split('\r').join('<br>');
            if (config.policyUrl) {
                var link = '<a href="' + config.policyUrl + '" title="' + texts.policyLink + '" target="_blank" class="link_externo">' + texts.policyLink + '</a>';
                var sentence = texts.policy.split('{link}').join(link);
                if (barText === '') {
                    barText = sentence;
                } else {
                    barText += ('.-!?'.indexOf(barText.slice(-1)) === -1 ? '.' : '') + '&nbsp;' + sentence;
                }
            }

            var bar = createNode('div', 'gpc-lgpd', 'posicionar gpc-lgpd-cor_' + settings.color + ' ' + (type === 2 ? 'botoes' : 'botao') + (settings.blocked ? ' site_bloquear' : ''));
            var barTextNode = createNode('div', 'gpc-lgpd_texto');
            barTextNode.innerHTML = barText;
            bar.appendChild(barTextNode);
            var buttons = createNode('div', 'gpc-lgpd_botoes');
            var configureButton = createNode('div', 'gpc-lgpd_botoes-configurar', 'gpc-lgpd_botoes-botao', texts.configure);
            var rejectButton = createNode('div', 'gpc-lgpd_botoes-rejeitar', 'gpc-lgpd_botoes-botao', texts.reject);
            var acceptButton = createNode('div', 'gpc-lgpd_botoes-confirmar', 'gpc-lgpd_botoes-botao', type === 2 ? texts.accept : texts.acceptNotice);
            if (type === 2) {
                buttons.appendChild(configureButton);
                buttons.appendChild(rejectButton);
            }
            buttons.appendChild(acceptButton);
            bar.appendChild(buttons);
            var closeButton = createNode('div', 'gpc-lgpd_fechar');
            if (type === 2) { bar.appendChild(closeButton); }
            document.body.appendChild(bar);

            setTimeout(function () {
                var reject = function () {
                    savePreferences('o:1&e:0&m:0');
                    bar.remove();
                    showReopenButton();
                };
                configureButton.addEventListener('click', openModal);
                rejectButton.addEventListener('click', reject);
                closeButton.addEventListener('click', reject);
                acceptButton.addEventListener('click', function () {
                    if (type === 2) {
                        savePreferences('o:1&e:1&m:1');
                        installCategories(['e', 'm'], true);
                        bar.remove();
                        showReopenButton();
                    } else {
                        savePreferences('o:1');
                        bar.remove();
                    }
                });
            }, 300);
            setTimeout(positionBanner, 500);
        }
    };
})();
'use strict';

var gac_timeout ={}, gac_timeout_resize;
function gacCor(el, attr){
 let v = el.getAttribute(attr);
 return (v && v.indexOf('--') === 0) ? 'var(' + v + ')' :v;
}
var GAccordion = function (){
 return{
 instalar:function (id){
 let instancias;
 if (id != undefined){instancias = document.querySelectorAll('#' + id + ' .gac');}
 else{instancias = document.querySelectorAll('.gac');}
 if (instancias){
 for (var i = 0;i < instancias.length;i++){
 id = instancias[i].closest('.gpc-e, .gpc-blocos_bloco_elemento').getAttribute('id');
 let ja_iniciado = false, abrir_primeiro = false;
 if (instancias[i].getAttribute('gac-abrir_primeiro') == 'true'){abrir_primeiro = true;}
 let itens = instancias[i].querySelectorAll('.gac-item_cabecalho');
 if (instancias[i].parentElement.classList.contains('gpc-e')){
 ja_iniciado = instancias[i].classList.contains('gac-ativo');
 instancias[i].classList.add('gac-ativo');
}
 if (itens){
 if (!ja_iniciado){
 for (var x = 0;x < itens.length;x++){
 let atual = itens[x];
 if (document.getElementById(id).classList.contains('gpc-e')){
 itens[x].addEventListener('click', function (){GAccordion.abrir(atual.closest('.gpc-e').getAttribute('id'), atual);}, false);
 GAccordion.hover(atual);
}
 else{
 atual.closest('.gac-item').classList.remove('gac-aberto');
 let conteudo = atual.closest('.gac-item').querySelector('.gac-item_conteudo');
 conteudo.style.height = '';
 if (atual.closest('.gpc-blocos_bloco_elemento')){
 atual.style.color = gacCor(atual.closest('.gac'), 'data-color');
 atual.style.background = gacCor(atual.closest('.gac'), 'data-background-color');
}
}
}
}
 if (instancias[i].closest('.gpc-e')){
 let visivel = getComputedStyle(instancias[i].closest('.gpc-e'));
 if (abrir_primeiro && itens.length && visivel.visibility === 'visible' && visivel.display === 'block'){
 GAccordion.abrir(itens[0].closest('.gpc-e').getAttribute('id'), itens[0], true);
}
}
}
}
}
}, hover:function (cab){
 let gac = cab.closest('.gac');
 if (!gac || gac.getAttribute('data-color-hover') === null){return;}
 let pintar = function (hover){
 let item = cab.closest('.gac-item');
 if (!item || item.classList.contains('gac-aberto')){return;}
 cab.style.color = gacCor(gac, hover ? 'data-color-hover' :'data-color');
 cab.style.background = gacCor(gac, hover ? 'data-background-color-hover' :'data-background-color');
};
 cab.addEventListener('pointerenter', function (){pintar(true);}, false);
 cab.addEventListener('pointerleave', function (){pintar(false);}, false);
 cab.addEventListener('click', function (){pintar(true);}, false);
}, abrir:function (id, item, primeiro){
 if (primeiro == undefined){primeiro = false;}
 let instancia = document.querySelector("#" + id);
 if (instancia){
 if (item.closest('.gac-item').classList.contains('gac-aberto') && !primeiro){GAccordion.fechar(id, item);}
 else{
 let abertos = document.querySelectorAll('.gac-aberto');
 if (abertos && !primeiro){
 for (var i = 0;i < abertos.length;i++){
 if (abertos[i].closest('.gpc-e')){
 if (abertos[i].closest('.gpc-b')){
 if (instancia.closest('.gpc-b') && abertos[i].closest('.gpc-b').getAttribute('id') == instancia.closest('.gpc-b').getAttribute('id')){GAccordion.fechar(abertos[i].closest('.gpc-e').getAttribute('id'), abertos[i]);}
}else if (abertos[i].closest('.gpc_modal')){
 GAccordion.fechar(abertos[i].closest('.gpc-e').getAttribute('id'), abertos[i])
}
}
}
}
 item.closest('.gac-item').classList.add('gac-aberto');
 let conteudo = item.closest('.gac-item').querySelector('.gac-item_conteudo');
 let tamanho_conteudo = conteudo.scrollHeight;
 conteudo.style.height = tamanho_conteudo + 'px';
 if (instancia.closest('.gpc-blocos_bloco_elemento')){
 let itens = instancia.querySelectorAll('.gac-item_cabecalho');
 let ativo = item.closest('.gac-item');
 let conteudoEl = itens[0] ? itens[0].closest('.conteudo') :null;
 let temHoverAttrs = conteudoEl && conteudoEl.getAttribute('data-color-hover') !== null;
 for (var x = 0;x < itens.length;x++){
 let gi = itens[x].closest('.gac-item');
 if (gi === ativo){continue;}
 gi.classList.remove('gac-aberto');
 if (temHoverAttrs){
 gi.querySelector('.gac-item_cabecalho').style.color = gacCor(conteudoEl, 'data-color');
 gi.querySelector('.gac-item_cabecalho').style.background = gacCor(conteudoEl, 'data-background-color');
}
 gi.querySelector('.gac-item_conteudo').style.height = '';
}
 if (temHoverAttrs){
 ativo.querySelector('.gac-item_cabecalho').style.color = gacCor(conteudoEl, 'data-color-hover');
 ativo.querySelector('.gac-item_cabecalho').style.background = gacCor(conteudoEl, 'data-background-color-hover');
 ativo.querySelector('.gac-item_conteudo').style.color = gacCor(conteudoEl, 'data-color-texto');
 ativo.querySelector('.gac-item_conteudo').style.background = gacCor(conteudoEl, 'data-background-color-hover');
}
}
 if ((instancia.closest('.gpc-b') || instancia.closest('.gpc_modal')) && !document.querySelectorAll('#admin_centro').length){
 let elemento = instancia.closest('.gpc-e');
 let rotacao = GAccordion.rotacao(getComputedStyle(elemento)['transform']);
 let dif = GAccordion.calcularAjuste(rotacao, tamanho_conteudo);
 elemento.style.transform = `translate(${dif.deltaX}px, ${dif.deltaY}px) rotate(${rotacao}deg)`;
 if(rotacao != 0){conteudo.style.transition = 'none';}
 else{conteudo.style.transition = '';}
 if (instancia.closest('.gpc-blocos_bloco_elemento')){conteudo.style.height = 'auto';}
 GAccordion.reposicionar(elemento);
}else{
 let elemento = instancia.closest('.gpc-blocos_bloco_elemento');
 let rotacao = GAccordion.rotacao(getComputedStyle(elemento)['transform']);
 let dif = GAccordion.calcularAjuste(rotacao, tamanho_conteudo);
 tamanho_conteudo = tamanho_conteudo + dif.deltaY;
 if(rotacao != 0){conteudo.style.transition = 'none';}
 else{conteudo.style.transition = '';}
 elemento.style.transform = `translate(${dif.deltaX}px, ${dif.deltaY}px) rotate(${rotacao}deg)`;
 
 let elementos, bloco;
 if (instancia.closest('.gpc_modal')){
 elementos = instancia.closest('.gpc_modal').querySelectorAll('.gpc-blocos_bloco_elemento');
 bloco = instancia.closest('.gpc_modal');
}else{
 elementos = instancia.closest('.gpc-blocos_bloco_interno').querySelectorAll('.gpc-blocos_bloco_elemento');
 bloco = instancia.closest('.gpc-blocos_bloco_interno');
}
 if (elementos){
 let total_elementos = elementos.length;
 for (var i = 0;i < total_elementos;i++){
 if (elementos[i].getAttribute('id') != item.closest('.gpc-blocos_bloco_elemento').getAttribute('id')){
 elementos[i].classList.add('gac-movendo');
 if (
 parseFloat(elementos[i].offsetTop) >= (item.closest('.gpc-blocos_bloco_elemento').offsetTop + item.closest('.gpc-blocos_bloco_elemento').offsetHeight) &&
 elementos[i].getAttribute('id') != item.closest('.gpc-blocos_bloco_elemento').getAttribute('id') &&
 elementos[i].offsetParent
 ){elementos[i].style.top = (parseFloat(elementos[i].style.top) + tamanho_conteudo) + 'px';}
}
}
}
 bloco.classList.add('gac-movendo');
 bloco.style.setProperty('height', (parseFloat(bloco.style.height) + tamanho_conteudo) + 'px');
 if (instancia.closest('.gpc_modal')){PosicionarGM(instancia.closest('.gpc_modal').getAttribute('id'), false);}
 for (let i = 0;i < 8;i++){setTimeout(function (){gpc_controle['elementos_iniciados']['elemento'].updateRect();}, 40 * i);}
}
}
}
}, fechar:function (id, item){
 let instancia = document.querySelector("#" + id);
 if (instancia){
 if (gac_timeout.hasOwnProperty(id)){
 clearTimeout(gac_timeout[id]);
 delete gac_timeout[id];
}
 if (instancia.closest('.gpc-blocos_bloco_elemento')){
 let itens = item.closest('.gac').querySelectorAll('.gac-item_cabecalho');
 let gacEl = item.closest('.gac');
 let temHoverAttrs = gacEl && gacEl.getAttribute('data-color-hover') !== null;
 for (var x = 0;x < itens.length;x++){
 itens[x].closest('.gac-item').classList.remove('gac-aberto');
 if (temHoverAttrs){
 itens[x].closest('.gac-item').querySelector('.gac-item_cabecalho').style.color = gacCor(gacEl, 'data-color');
 itens[x].closest('.gac-item').querySelector('.gac-item_cabecalho').style.background = gacCor(gacEl, 'data-background-color');
}
 itens[x].closest('.gac-item').querySelector('.gac-item_conteudo').style.height = '';
}
}
 item.closest('.gac-item').classList.remove('gac-aberto');
 let conteudo = item.closest('.gac-item').querySelector('.gac-item_conteudo');
 conteudo.style.height = '';
 if ((instancia.closest('.gpc-b') || instancia.closest('.gpc_modal')) && !document.querySelectorAll('#admin_centro').length){
 let elemento = instancia.closest('.gpc-e');
 let rotacao = GAccordion.rotacao(getComputedStyle(elemento)['transform']);
 elemento.style.transform = `translate(0px, 0px) rotate(${rotacao}deg)`;
 GAccordion.reposicionar(elemento);
}else{
 let elemento = instancia.closest('.gpc-blocos_bloco_elemento');
 let rotacao = GAccordion.rotacao(getComputedStyle(elemento)['transform']);
 elemento.style.transform = `translate(0px, 0px) rotate(${rotacao}deg)`;
 let versao = '';
 if (document.getElementById('gpc-blocos').classList.contains('mobile')){versao = '_mobile';}
 
 let elementos, bloco;
 if (instancia.closest('.gpc_modal')){
 elementos = instancia.closest('.gpc_modal').querySelectorAll('.gpc-blocos_bloco_elemento');
 bloco = instancia.closest('.gpc_modal');
}else{
 elementos = instancia.closest('.gpc-blocos_bloco_interno').querySelectorAll('.gpc-blocos_bloco_elemento');
 bloco = instancia.closest('.gpc-blocos_bloco_interno');
}
 if (elementos){
 let total_elementos = elementos.length;
 for (var i = 0;i < total_elementos;i++){
 if (
 parseFloat(elementos[i].style.top) >= (parseFloat(instancia.style.top) + parseFloat(getComputedStyle(instancia)['height'])) &&
 elementos[i].getAttribute('id') != id &&
 elementos[i].offsetParent
 ){elementos[i].setAttribute('style', elementos_pagina[elementos[i].getAttribute('gpc_id_elemento')]['estilos' + versao]);}
}
}
 bloco.setAttribute('style', blocos_pagina[bloco.getAttribute('gpc_id_bloco')]['estilos' + versao]);
 if (instancia.closest('.gpc_modal')){PosicionarGM(instancia.closest('.gpc_modal').getAttribute('id'), false);}
 for (let i = 0;i < 8;i++){setTimeout(function (){gpc_controle['elementos_iniciados']['elemento'].updateRect();}, 40 * i);}
}
 
 let elementos = document.querySelectorAll('.gac-movendo');
 if (elementos){for (var i = 0;i < elementos.length;i++){elementos[i].classList.remove('gac-movendo');}}
}
}, resize:function (id){
 if (document.querySelectorAll('#admin_centro').length){return false;}
 let instancias;
 if (id != undefined){instancias = document.querySelectorAll('#' + id + ' .gac');}
 else{instancias = document.querySelectorAll('.gac');}
 if (instancias){
 let acordeoes = [], blocos = [];
 for (var i = 0;i < instancias.length;i++){
 let elemento = instancias[i].closest('.gpc-e');
 let itens = instancias[i].querySelectorAll('.gac-aberto');
 if (!elemento || !itens.length || !(elemento.closest('.gpc-b') || elemento.closest('.gpc_modal'))){continue;}
 for (var x = 0;x < itens.length;x++){itens[x].querySelector('.gac-item_conteudo').style.height = 'auto';}
 if (blocos.indexOf(elemento.closest('.gpc-b, .gpc_modal')) < 0){blocos.push(elemento.closest('.gpc-b, .gpc_modal'));acordeoes.push(elemento);}
}
 for (var i = 0;i < acordeoes.length;i++){GAccordion.reposicionar(acordeoes[i]);}
}
}, reposicionar:function (elemento){
 let bloco = elemento.closest('.gpc-b, .gpc_modal');
 let id_bloco = (elemento.closest('.gpc-b') ? bloco.getAttribute('id') :bloco.getAttribute('gpc_id_elemento'));
 let versao = 'desktop';
 if (window.innerWidth < 800){versao = 'mobile';}
 let elementos = elemento.closest('.centralizar, .gpc_modal').querySelectorAll('.gpc-e');
 let medidas = [], abertos = [];
 for (var i = 0;i < elementos.length;i++){
 let semente = elementos_posicao[elementos[i].getAttribute('id')];
 if (!semente || !elementos[i].offsetParent){elementos[i].style.top = '';continue;}
 let item = elementos[i].querySelector('.gac-aberto');
 let crescimento = 0, pending = 0, altura = elementos[i].offsetHeight;
 if (item){
 altura = Math.max(altura, elementos[i].scrollHeight);
 let content = item.querySelector('.gac-item_conteudo');
 crescimento = content.scrollHeight;
 pending = Math.max(0, crescimento - content.offsetHeight);
 let rotacao = GAccordion.rotacao(getComputedStyle(elementos[i])['transform']);
 if (rotacao == 90 || rotacao == 270){crescimento = 0;}
 else{crescimento = crescimento + GAccordion.calcularAjuste(rotacao, crescimento).deltaY;}
}
 let medida ={elemento:elementos[i], topo:parseFloat(semente[versao]), altura:altura + pending, crescimento:crescimento, deslocamento:0};
 medidas.push(medida);
 if (item){abertos.push(medida);}
}
 GAccordion.deslocar(medidas);
 let fimAntes = 0, fimDepois = 0;
 for (var i = 0;i < medidas.length;i++){
 fimAntes = Math.max(fimAntes, medidas[i].topo + medidas[i].altura - medidas[i].crescimento);
 fimDepois = Math.max(fimDepois, medidas[i].topo + medidas[i].deslocamento + medidas[i].altura);
 medidas[i].elemento.classList.add('gac-movendo');
 medidas[i].elemento.style.top = (medidas[i].deslocamento ? (medidas[i].topo + medidas[i].deslocamento) + 'px' :'');
}
 bloco.classList.add('gac-movendo');
 if (blocos_posicao[id_bloco]){
 if (abertos.length){bloco.style.setProperty('height', (blocos_posicao[id_bloco][versao] + Math.max(0, fimDepois - fimAntes)) + 'px', 'important');}
 else{bloco.style.height = '';}
}
 if (elemento.closest('.gpc_modal')){PosicionarGM(elemento.closest('.gpc_modal').getAttribute('id'), false);}
}, deslocar:function (medidas){
 // O empurrão passa em cadeia: quem desce empurra o que está abaixo dele na mesma faixa, mesmo fora da faixa do FAQ.
 let ordem = medidas.slice().sort(GAccordion.porTopo);
 for (var i = 0;i < ordem.length;i++){
 for (var x = 0;x < i;x++){
 let acima = ordem[x];
 if (ordem[i].topo >= (acima.topo + acima.altura - acima.crescimento) && GAccordion.sobrepoeHorizontal(ordem[i].elemento, acima.elemento)){ordem[i].deslocamento = Math.max(ordem[i].deslocamento, acima.deslocamento + acima.crescimento);}
 else if (GAccordion.isInside(ordem[i], acima)){ordem[i].deslocamento = Math.max(ordem[i].deslocamento, acima.deslocamento);}
}
}
}, porTopo:function (a, b){
 return a.topo - b.topo || (b.altura - b.crescimento) - (a.altura - a.crescimento);
}, isInside:function (inner, outer){
 let innerBottom = inner.topo + inner.altura - inner.crescimento;
 let outerBottom = outer.topo + outer.altura - outer.crescimento;
 let innerRight = inner.elemento.offsetLeft + inner.elemento.offsetWidth;
 let outerRight = outer.elemento.offsetLeft + outer.elemento.offsetWidth;
 return inner.topo >= outer.topo && innerBottom <= outerBottom && inner.elemento.offsetLeft >= outer.elemento.offsetLeft && innerRight <= outerRight;
}, sobrepoeHorizontal:function (a, b){
 return a.offsetLeft < (b.offsetLeft + b.offsetWidth) && b.offsetLeft < (a.offsetLeft + a.offsetWidth);
}, rotacao:function (transform){
 
 const resultados = transform.match(/matrix\(([^,]+),\s*([^,]+),\s*([^,]+),\s*([^,]+),\s*([^,]+),\s*([^)]+)\)/);
 if (!resultados) return 0;
 
 const a = parseFloat(resultados[1]);
 const b = parseFloat(resultados[2]);
 
 let graus = Math.atan2(b, a) * (180 / Math.PI);
 graus = graus % 360;
 if (graus < 0){graus += 360;}
 
 return parseFloat(graus.toFixed(2));
}, calcularAjuste:function (angulo, tamanhoConteudo){
 // Convertendo o ângulo de rotação para radianos
 let radianos = angulo * Math.PI / 180;
 // Calculando os ajustes baseado na expansão do conteúdo e no ângulo de rotação
 let ajusteX = (Math.sin(radianos) * tamanhoConteudo / 2) * -1;
 let ajusteY = ((1 - Math.cos(radianos)) * tamanhoConteudo / 2) * -1;
 // Retornando os ajustes
 return{deltaX:ajusteX, deltaY:ajusteY};
}

}
}();
window.addEventListener('load', function (){GAccordion.instalar();}, false);
window.addEventListener('resize', function (){
 const elementos = document.querySelectorAll('.gac-movendo');
 if (elementos){for (var i = 0;i < elementos.length;i++){elementos[i].classList.remove('gac-movendo');}}
 if (gac_timeout_resize){clearTimeout(gac_timeout_resize);}
 const largura = window.innerWidth;
 gac_timeout_resize = setTimeout(function (){if (largura == window.innerWidth){GAccordion.resize();}}, 50);
}, false);'use strict';

var carregando = false;

var GLoading = function(){
 return{
 instalar :function(){
 
 var gl = document.querySelector('#gloading');
 if (gl == null || gl == undefined){
 var gl_loading = document.createElement("div");
 gl_loading.id = 'gloading';
 gl_loading.className = 'gloading_esconder';
 gl_loading.innerHTML = '<span></span>';
 document.body.appendChild(gl_loading);
}
},
 carregar :function(configuracao){
 
 if (configuracao.hasOwnProperty('ativar') == false){configuracao.ativar = false;}
 if (configuracao.ativar != true && configuracao.ativar != false){configuracao.ativar = false;}
 if (configuracao.hasOwnProperty('tempo') == false){configuracao.tempo = 0;}
 if (configuracao.hasOwnProperty('tipo') == false){configuracao.tipo = 'barra';}
 if (configuracao.tipo != 'barra' && configuracao.tipo != 'tela'){configuracao.tipo = 'barra';}
 
 var gl = document.querySelector('#gloading');
 
 if (gl != null && gl != undefined){
 
 if (configuracao.ativar == true){GLoading.carregar_mostrar(gl, configuracao);}
 
 if (configuracao.ativar == false || configuracao.tempo != 0){GLoading.carregar_esconder(gl, configuracao);}
}
},
 carregar_mostrar :function(gl, configuracao){
 
 carregando = true;
 
 gl.classList.add('gloading_'+configuracao.tipo+'_carregando');
},
 carregar_esconder :function(gl, configuracao){
 (function(gl, configuracao){
 if(configuracao.tempo > 0){
 setTimeout(function(){
 
 if (gl.classList.contains('gloading_tela_carregando')){gl.classList.remove('gloading_tela_carregando');}
 if (gl.classList.contains('gloading_barra_carregando')){gl.classList.remove('gloading_barra_carregando');}
 
 carregando = false;
}, configuracao.tempo);
}else{
 
 if (gl.classList.contains('gloading_tela_carregando')){gl.classList.remove('gloading_tela_carregando');}
 if (gl.classList.contains('gloading_barra_carregando')){gl.classList.remove('gloading_barra_carregando');}
 
 carregando = false;
}
})(gl, configuracao);
}
};
}();




 $(function(){
 $('body').on('click', '.check .check-borda, .check .check-texto',function(evento){
 
 var check = $(this).closest('.check');
 var check_borda = check.find('.check-borda');
 var campo = check.closest('.admin_campos-campo').find('.admin_campo');
 
 if (!check.hasClass('check_selecionado')){
 
 check.addClass('check_selecionado');
 check_borda.addClass('check-borda_efeito').html("<span class='check-borda-bolinha'></span>");
}else{
 
 check.removeClass('check_selecionado');
 check_borda.html("");
}
 var valores = '', opcoes = check.closest('.checks').find('.check_selecionado');
 if(opcoes.length){
 opcoes.each(function(){valores += $(this).attr('id')+',';});
 valores = valores.substr(0,(valores.length-1));
}
 campo.val(valores).trigger('change');
 ValidacaoCampos(campo);
 setTimeout(function(){check_borda.removeClass('check-borda_efeito');},200);
});
});
'use strict';
var GFM = function(){
 return{
 instalar :function(configuracao){
 
 if (configuracao.hasOwnProperty('elemento') == false){configuracao.elemento = '';}
 if (configuracao.hasOwnProperty('mascara') == false){configuracao.mascara = '';}
 if (configuracao.hasOwnProperty('placeholder') == false){configuracao.placeholder = '';}
 
 var elementos = document.querySelectorAll(configuracao.elemento);
 
 for (var i = 0;i < elementos.length;i++){
 (function(configuracao, elemento){
 
 if (elemento !== undefined && elemento !== null){
 
 if (elemento.dataset.gfm_mascara !== undefined && elemento.dataset.gfm_mascara !== null){configuracao.mascara = elemento.dataset.gfm_mascara;}
 if (elemento.dataset.gfm_placeholder !== undefined && elemento.dataset.gfm_placeholder !== null){configuracao.placeholder = elemento.dataset.gfm_placeholder;}
 
 if (elemento.addEventListener){
 elemento.addEventListener("focusin", function (evento){GFM.campo_focusin(configuracao, elemento, evento);});
 elemento.addEventListener("focusout", function (evento){GFM.campo_focusout(configuracao, elemento, evento);});
 elemento.addEventListener('input', function (evento){GFM.campo_digitar(configuracao, elemento, evento);});
}else if (elemento.attachEvent){
 elemento.attachEvent("onfocusin", function (evento){GFM.campo_focusin(configuracao, elemento, evento);});
 elemento.attachEvent("onfocusout", function (evento){GFM.campo_focusout(configuracao, elemento, evento);});
 elemento.attachEvent('oninput', function (evento){GFM.campo_digitar(configuracao, elemento, evento);});
}
}
})(configuracao, elementos[i]);
}
},
 campo_focusin :function(configuracao, elemento, evento){
 
 if (elemento.placeholder){elemento.dataset.gfm_placeholder_anterior = elemento.placeholder;}
 else{elemento.dataset.gfm_placeholder_anterior = ' ';}
 if (configuracao.placeholder){elemento.placeholder = configuracao.placeholder;}
 
 elemento.maxLength = configuracao.mascara.length;
},
 campo_focusout :function(configuracao, elemento, evento){
 
 if (elemento.value.length < configuracao.mascara.replace('9','').replace('Z','').replace('D','').replace('?','').length){elemento.value = '';}
 
 if (elemento.dataset.gfm_placeholder_anterior){elemento.placeholder = elemento.dataset.gfm_placeholder_anterior;}
},
 campo_digitar :function(configuracao, elemento, evento){
 if (evento.inputType && evento.inputType.indexOf('delete') === 0){return;}
 if (evento.data != null){
 var tecla_codigo = evento.data.charCodeAt(0);
 if (tecla_codigo === 8 || tecla_codigo === 46 || tecla_codigo === 16 || tecla_codigo === 17 || tecla_codigo === 18){return;}
 if (tecla_codigo === 37 || tecla_codigo === 38 || tecla_codigo === 39 || tecla_codigo === 40){return;}
}
 evento.preventDefault();
 evento.stopPropagation();
 var texto = elemento.value;
 var posicionar_cursor = false;
 if (typeof elemento.selectionStart == "number" && typeof elemento.selectionEnd == "number"){
 var selecao_inicio = elemento.selectionStart;
 var selecao_fim = elemento.selectionEnd;
 if (selecao_inicio != selecao_fim || elemento.value.length != selecao_fim){
 posicionar_cursor = true;
}
}
 var texto_tamanho = texto.length;
 var texto_novo = '';
 var caractere = '';
 for (var numero_mascara = 0, numero_texto = 0;numero_mascara < configuracao.mascara.length;++numero_mascara){
 caractere = texto.charAt(numero_texto);
 switch (configuracao.mascara.charAt(numero_mascara)){
 case '0' :
 case '9' :
 if (/\d/.test(caractere)){texto_novo += caractere;}
 ++numero_texto;
 break;
 case 'A' :
 case 'Z' :
 if (/[a-z]/i.test(caractere)){texto_novo += caractere;}
 ++numero_texto;
 break;
 case 'C' :
 case 'D' :
 if (/[a-z0-9]/i.test(caractere)){texto_novo += caractere;}
 ++numero_texto;
 break;
 case 'X' :
 case '?' :
 texto_novo += caractere;
 ++numero_texto;
 break;
 default :
 texto_novo += configuracao.mascara.charAt(numero_mascara);
 if (configuracao.mascara.charAt(numero_mascara) == texto.charAt(numero_mascara)){
 ++numero_texto;
}else{if (posicionar_cursor && numero_texto+1 == selecao_inicio){++selecao_inicio;}}
 break;
}
 if (numero_texto == texto_tamanho){break;}
}
 elemento.value = texto_novo;
 if (posicionar_cursor && elemento.setSelectionRange){elemento.setSelectionRange(selecao_inicio, selecao_inicio);}
}
};
}();


 
 var gm_quantidade = 0;
 function AbrirGM(id_gm, componente, configuracao){
 
 var z_index_fundo = 999, z_index_caixa = 1000;
 if($('#gpc-menu').length){
 z_index_fundo = 999999999999902;
 z_index_caixa = 999999999999903;
}
 var gm_conteudos = '';
 if (configuracao['gm']['conteudos']){$.each(configuracao['gm']['conteudos'], function (classe, div){if (div.conteudo){gm_conteudos += "<div class='"+componente+"-"+classe+"' "+div.extras+" style='"+div.estilos+"'>"+div.conteudo+"</div>";}});}
 var gm_fundo_conteudos = '';
 if (configuracao['gm']['conteudos']){$.each(configuracao['gm_fundo']['conteudos'], function (classe, div){if (div.conteudo){gm_fundo_conteudos += "<div class='"+componente+"_fundo-"+classe+"' "+div.extras+" style='"+div.estilos+"'>"+div.conteudo+"</div>";}});}
 var scroll = (window.gScrollTop ? window.gScrollTop() : window.scrollY);
 var tela_altura = $(window).height();
 if(componente == 'gpc_modal' && $('#gpc-blocos_editor').length){
 scroll = (document.getElementById("gpc-blocos").scrollTop-$('#gpc-blocos').offset().top);
 tela_altura = $('#gpc-blocos_editor').height();
}
 
 if(componente == 'gpc_modal' && $('#gpc-blocos_editor').length){$('#gpc-blocos_editor').append("<div gm_id='"+id_gm+"' gm_componente='"+componente+"' class='gm_fundo "+id_gm+" "+configuracao['gm_fundo']['classes']+"' "+configuracao['gm_fundo']['extras']+" style='z-index:"+(z_index_fundo+gm_quantidade)+";"+configuracao['gm_fundo']['estilos']+"'>"+gm_fundo_conteudos+"</div>");}
 else{$("body").append("<div gm_id='"+id_gm+"' gm_componente='"+componente+"' class='gm_fundo "+id_gm+" "+configuracao['gm_fundo']['classes']+"' "+configuracao['gm_fundo']['extras']+" style='z-index:"+(z_index_fundo+gm_quantidade)+";"+configuracao['gm_fundo']['estilos']+"'>"+gm_fundo_conteudos+"</div>");}
 
 $("."+id_gm).addClass('gm_fundo_ativo');
 if(!$(".gm").length || $('.gpc_modal').lenght){
 
 if(componente == 'gpc_modal' && $('#gpc-blocos_editor').length){$('#gpc-blocos_editor').addClass('body_bloquear');}
 else{
 if(componente == 'gpc_modal_popup'){$("body").addClass('body_bloquear_site');}
 else{
 $("body").addClass('body_bloquear');
 if(componente == 'gpc_modal_imagens'){$("body").css({'overflow':'hidden'});}
}
}
 
 if($('#site').length && componente != 'gma_modal'){$('#site').addClass('site_borrar').css({'top':-scroll+'px','height':($('#site').height()+scroll)+''});}
 else if(componente == 'gpc_modal' && $('#gpc-blocos_editor').length){$('#gpc-blocos_editor-blocos').addClass('administrador_borrar').css({'top':-(scroll)+'px'});}
 else{$('#administrador').addClass('administrador_borrar').css({'top':-scroll+'px'});}
}
 
 if(componente == 'gpc_modal' && $('#gpc-blocos_editor').length){$('#gpc-blocos_editor').append("<div id='"+id_gm+"' gm_componente='"+componente+"' gm_scroll='"+scroll+"' class='gm "+configuracao['gm']['classes']+"' "+configuracao['gm']['extras']+" style='z-index:"+(z_index_caixa+gm_quantidade)+";top:"+tela_altura+"px;"+configuracao['gm']['estilos']+"'>"+gm_conteudos+"</div>");}
 else if(componente == 'gma_modal'){$("body").append("<div id='"+id_gm+"' gm_componente='"+componente+"' gm_scroll='"+scroll+"' class='gm gm_efeitos "+configuracao['gm']['classes']+"' "+configuracao['gm']['extras']+" style='z-index:"+(z_index_caixa+gm_quantidade)+";top:"+((tela_altura/100)*5)+"px;"+configuracao['gm']['estilos']+"'>"+gm_conteudos+"</div>");}
 else if(componente == 'gpc_modal_popup'){$("body").append("<div id='"+id_gm+"' gm_componente='"+componente+"' gm_scroll='"+scroll+"' class='gm gm_esconder "+configuracao['gm']['classes']+"' "+configuracao['gm']['extras']+" style='z-index:"+(z_index_caixa+gm_quantidade)+";top:"+(tela_altura+scroll)+"px;"+configuracao['gm']['estilos']+"'>"+gm_conteudos+"</div>");}
 else{$("body").append("<div id='"+id_gm+"' gm_componente='"+componente+"' gm_scroll='"+scroll+"' class='gm gm_esconder "+configuracao['gm']['classes']+"' "+configuracao['gm']['extras']+" style='z-index:"+(z_index_caixa+gm_quantidade)+";top:"+tela_altura+"px;"+configuracao['gm']['estilos']+"'>"+gm_conteudos+"</div>");}
 
 if(componente == 'gma_modal'){
 setTimeout(function(){
 $('#'+id_gm).css('opacity', '1');
 PosicionarGM(id_gm);
},250);
}else{setTimeout(function(){PosicionarGM(id_gm);},150);}
 
 window.addEventListener('resize', function(event){
 if(componente != 'gpc_modal'){
 if (componente == 'gmi'){PosicionarGM(id_gm, false);}
 else{PosicionarGM(id_gm);}
}
});
}
 function PosicionarGM(id_gm, efeitos){
 
 if(efeitos === undefined || efeitos === ''){efeitos = true;}
 
 var gm = $("#"+id_gm);
 if (gm.length){
 
 var tela_altura = $(window).height();
 var tela_largura = $(window).width();
 var tela = (window.gScrollTop ? window.gScrollTop() : window.scrollY);
 if($('.gm').length > 1){tela = 0;}
 
 if (gm.attr('gm_componente') == 'gpc_modal'){
 tela = document.getElementById("gpc-blocos").scrollTop;
 tela_altura = $('#gpc-blocos_editor').height();
 gm.find('.gpc_modal-centro').removeAttr('style');
 var gm_fundo = $("."+id_gm);
 var height = 20;
 $('.'+gpc_controle['classe_bloco']).each(function(){height += $(this).height();});
 gm_fundo.css({'height':height+'px'});
}
 if (gm.attr('gm_componente') == 'gpc_modal_formulario'){gm.find('.gpc_modal_formulario-centro').removeAttr('style');}
 if (gm.attr('gm_componente') == 'gml'){gm.find('.gml-centro').removeAttr('style');}
 if (gm.attr('gm_componente') == 'gmf'){gm.find('.gmf-centro').removeAttr('style');}
 if (gm.attr('gm_componente') == 'gm_configurar_dns_completo'){gm.find('.gm_configurar_dns_completo-centro').removeAttr('style');}
 if (gm.attr('gm_componente') == 'guo'){gm.find('.guo-passos').removeAttr('style');}
 if (gm.attr('gm_componente') == 'gsp'){gm.find('.gmf-opcoes').removeAttr('style');}
 if (gm.attr('gm_componente') == 'gpc_modal_imagens'){gm.find('.gpc_modal_imagens-centro, .gpc_modal_imagens-centro-pastas, .gpc_modal_imagens-centro-fotos').removeAttr('style');}
 if (gm.attr('gm_componente') == 'gmi'){
 
 var imagem = CalcularGMI(gmi_elemento['elemento']);
 
 if (gmi_caixa['elemento']){
 
 gmi_caixa['elemento'].css({'width':imagem['largura']+'px', 'height':imagem['altura']+'px'});
 
 gmi_caixa_imagem['elemento'].css({'width':imagem['largura']+'px', 'height':imagem['altura']+'px'});
}
}
 if (gm.attr('gm_componente') == 'gmi_informacoes'){gm.find('.gmi_informacoes-centro').removeAttr('style');}
 if (gm.attr('gm_componente') == 'gmi_comentarios'){gm.find('.gmi_comentarios-centro').css('height','100%');}
 
 var gm_largura = gm.width();
 
 var gm_altura = 0;
 if (gm.attr('gm_componente') == 'gpc_modal_imagens' || gm.attr('gm_componente') == 'gml'){gm_altura = tela_altura;
}else if (gm.attr('gm_componente') == 'gpc_modal_popup' || gm.attr('gm_componente') == 'gpc_modal'){
 if(gm.attr('gm_componente') == 'gpc_modal_popup'){tela = 0;}
 gm_altura = $('.gpc_modal').height();
 var gm_fundo = $("."+id_gm);
 var height = 20;
 if (gm.attr('gm_componente') == 'gpc_modal_popup'){
 gm_altura = $('.gpc_modal_popup-centro').height();
 $('.gpc-b').each(function(){height += $(this).height();});
}else{$('.'+gpc_controle['classe_bloco']).each(function(){height += $(this).height();});}
 if (gm_altura >= tela_altura){
 $('#site').css({'height':(gm_altura+Math.abs(parseFloat($('#site').css('top')))+70)+'px'});
 gm_fundo.css({'height':(gm_altura+70)+'px'});
}else{
 $('#site').css({'height':(tela_altura+Math.abs(parseFloat($('#site').css('top'))))+'px'});
 if(gm_altura+20 >= (gm_fundo.height()-10)){gm_fundo.css({'height':(tela_altura+10)+'px'});}
 else{gm_fundo.css({'height':tela_altura+'px'});}
}
}else if (gm.attr('gm_componente') == 'gpc_modal_formulario'){gm_altura = $('.gpc_modal_formulario').height();
}else if (gm.attr('gm_componente') == 'gma_modal'){gm_altura = $('#gm-gpages_modal').height();
}else{gm.children().each(function(){gm_altura += $(this).outerHeight(true);});}
 if (gm_altura >= tela_altura){
 if (gm.attr('gm_componente') == 'gpc_modal_formulario'){gm.find('.gpc_modal_formulario-centro').css({'height':$('.gpc_modal_formulario').height()+'px'});}
 if (gm.attr('gm_componente') == 'gpc_modal'){gm.find('.gpc_modal-centro').css({'height':$('.gpc_modal').height()+'px'});}
 if (gm.attr('gm_componente') == 'gpc_modal_popup'){gm.find('.gpc_modal_popup-centro').css({'height':$('.gpc_modal_popup').height()+'px'});}
 if (gm.attr('gm_componente') == 'gml'){
 
 tela += 20;
 gm.find('.gml-centro, .gml-opcoes-lista-lateral, .gml-opcoes-lista-opcoes').css({'height':((tela_altura-(gm.find('.gml-topo').outerHeight()))-50)+'px'});
}
 if (gm.attr('gm_componente') == 'gmf'){gm.find('.gmf-centro').css({'height':((tela_altura-((gm.find('.gmf-topo').outerHeight())+(gm.find('.gmf-rodape').outerHeight())))-20)+'px'});}
 if (gm.attr('gm_componente') == 'gm_configurar_dns_completo'){gm.find('.gm_configurar_dns_completo-centro').css({'height':((tela_altura-((gm.find('.gm_configurar_dns_completo-topo').outerHeight())+(gm.find('.gm_configurar_dns_completo-rodape').outerHeight())))-20)+'px'});}
 if (gm.attr('gm_componente') == 'gpc_modal_imagens'){
 tela += 50;
 gm.find('.gpc_modal_imagens-centro, .gpc_modal_imagens-centro-pastas, .gpc_modal_imagens-centro-fotos').css({'height':((tela_altura-(gm.find('.gpc_modal_imagens-topo').outerHeight()))-120)+'px'});
}
 if (gm.attr('gm_componente') == 'guo'){gm.find('.guo-passos').css({'height':(gm_altura-(gm_altura-tela_altura)-96)+'px'});}
 if (gm.attr('gm_componente') == 'gsp'){gm.find('.gsp-opcoes').css({'height':((tela_altura-((gm.find('.gsp-topo').outerHeight())+(gm.find('.gsp-rodape').outerHeight())))-20)+'px'});}
 if (gm.attr('gm_componente') == 'gmi_informacoes'){gm.find('.gmi_informacoes-centro').css({'height':((tela_altura-((gm.find('.gmi_informacoes-topo').outerHeight())))-20)+'px'});}
 if (gm.attr('gm_componente') == 'gmi_comentarios'){gm.find('.gmi_comentarios-centro').css({'height':((tela_altura-((gm.find('.gmi_comentarios-topo').outerHeight())+(gm.find('.gmi_comentarios-rodape').outerHeight())))-20)+'px'});}
 
 if (efeitos){
 if (!gm.hasClass('gm_efeitos')){gm.addClass('gm_efeitos');}
}else{
 if (gm.hasClass('gm_efeitos')){gm.removeClass('gm_efeitos');}
}
 
 if(gm.attr('gm_componente') == 'gpc_modal_popup'){
 setTimeout(function(){
 gm.css({'top':(tela+10)+'px'}).removeClass('gm_esconder');
 $('.'+id_gm).css({'overflow':''});
},25);
}else if (gm.attr('gm_componente') == 'gma_modal'){setTimeout(function(){gm.css({'top':(tela)+'px'}).removeClass('gm_esconder');},25);}
 else{
 setTimeout(function(){
 gm.css({'top':(tela+10)+'px'}).removeClass('gm_esconder');
 if(gm.attr('gm_componente') == 'gpc_modal' && typeof gpc_controle['elementos_iniciados'][id_gm] == 'object'){
 
 if(Object.keys(gpc_controle['elementos_iniciados']).length){
 $.each(gpc_controle['elementos_iniciados'], function (i, elemento_iniciado){
 if(typeof gpc_controle['elementos_iniciados'][i].updateRect == 'function'){gpc_controle['elementos_iniciados'][i].updateRect();}
});
}
}
},25);
}
}else{
 if (gm.attr('gm_componente') == 'gpc_modal_imagens'){gm.find('.gpc_modal_imagens-centro, .gpc_modal_imagens-centro-pastas, .gpc_modal_imagens-centro-fotos').css({'height':((gm_altura-(gm.find('.gpc_modal_imagens-topo').outerHeight()))-120)+'px'});}
 if (gm.attr('gm_componente') == 'gml'){gm.find('.gml-centro, .gml-opcoes-lista-lateral, .gml-opcoes-lista-opcoes').css({'height':((tela_altura-(gm.find('.gml-topo').outerHeight()))-50)+'px'});}
 
 if (efeitos){if (!gm.hasClass('gm_efeitos')){gm.addClass('gm_efeitos');}}else{if (gm.hasClass('gm_efeitos')){gm.removeClass('gm_efeitos');}}
 
 if(gm.attr('gm_componente') == 'gpc_modal_popup'){
 setTimeout(function(){
 gm.css({'top':(((tela_altura-gm_altura)/2)+tela)+'px','bottom':'initial'}).removeClass('gm_esconder');
 $('.'+id_gm).css({'overflow':''});
},25);
}else{
 setTimeout(function(){
 gm.css({'top':(((tela_altura-gm_altura)/2)+tela)+'px','bottom':'initial'}).removeClass('gm_esconder');
 if(gm.attr('gm_componente') == 'gpc_modal' && typeof gpc_controle['elementos_iniciados'][id_gm] == 'object'){gpc_controle['elementos_iniciados'][id_gm].updateRect();}
},25);
}
}
}
}
 function FecharGM(id_gm){
 var gm = $("#"+id_gm);
 if (gm.length){
 var componente = gm.attr('gm_componente');
 if(componente == 'gpc_modal_formulario'){MostrarPreview(false);}
 if(gm.attr('id') == 'gm-plano_alteracao_pagamento' || gm.attr('id') == 'gm-plano_alteracao' || gm.attr('id') == 'gm-plano_contratou'){
 editou = false;
 editou_caixa = false;
 GLoading.carregar({'ativar':false});
 document.location.reload();
}
 if(gm.attr('gm_componente') == 'gpc_modal' && typeof gpc_controle['elementos_iniciados'][id_gm] == 'object'){
 gpc_controle['elementos_iniciados'][id_gm].destroy();
 delete gpc_controle['elementos_iniciados'][id_gm];
}
 
 var gm_fundo = $("."+id_gm);
 var tela = (window.gScrollTop ? window.gScrollTop() : window.scrollY);
 var tela_altura = $(window).height();
 if (componente == 'gpc_modal'){
 tela_largura = $('#gpc-blocos_editor').width();
 tela = document.getElementById("gpc-blocos").scrollTop;
}
 
 if (!gm.hasClass('gm_efeitos')){gm.addClass('gm_efeitos');}
 
 if(componente == 'gma_modal'){gm.css({'opacity':'0'});}
 else{gm.css({'top':(tela_altura+tela)+'px'});}
 
 setTimeout(function(){gm_fundo.removeClass('gm_fundo_ativo');},100);
 
 setTimeout(function(){
 
 if($('.gm_fundo').length == 1){
 if (componente == 'gpc_modal'){
 $('.'+gpc_controle['classe_elemento_adicionar']+'[gpc_tipo="bloco"]').removeClass('esconder');
 var elemento_original = $('.gpc_modal').attr('gpc_id_elemento');
 if(gpc_controle['elementos_selecionados']['elementos_resize'] != ''){
 gpc_controle['elementos_selecionados'] ={'elementos':{}, 'elementos_resize':'', 'total' :0,'helper':{'largura':0,'altura':0,'left_original':'','top_original':'','elemento_left_original':'','elemento_top_original':'','scrollTop':$("#gpc-blocos").offset().top,'scrollLeft':$("#gpc-blocos").scrollLeft()}};
 $('#'+gpc_controle['classe_elementos_selecionados']).remove();
 $('.ui-selected').removeClass('ui-selected');
}
 setTimeout(function(){
 $('#elementos_'+elemento_original).addClass('ativo').trigger('click');
 gpc_controle['elementos_iniciados']['elemento']['target'] = $('#elementos_'+elemento_original)[0];
 gpc_controle['elementos_iniciados']['elemento'].updateRect();
 gpc_controle['elementos_iniciados']['elemento'].selfElement.style.opacity = 1;
},300);
 $('#gpc-blocos_editor-blocos').removeClass('administrador_borrar').removeAttr('style');
 $('.'+gpc_controle['classe_bloco_configurar']).remove();
}else if ($('#site').length){
 if($('#site').closest('.gmf').length){$('#administrador').removeClass('administrador_borrar').removeAttr('style');}
 else{$('#site').removeClass('site_borrar').removeAttr('style');}
}else{$('#administrador').removeClass('administrador_borrar').removeAttr('style');}
}
 
 if($('.gm_fundo').length == 1){
 if (componente == 'gpc_modal'){$('#gpc-blocos_editor').removeClass('body_bloquear');}
 else{$('body').removeClass('body_bloquear body_bloquear_site');}
}
 
 if($('.gm_fundo').length == 1){
 if(componente == 'gpc_modal'){document.getElementById("gpc-blocos").scrollTop = parseFloat(gm.attr('gm_scroll'))+$('#gpc-blocos').offset().top;}
 else if(window.gScrollSet){window.gScrollSet(parseFloat(gm.attr('gm_scroll'))||0, false);}
 else{window.scroll({top:gm.attr('gm_scroll'), behavior:"auto"});}
}
 
 gm.remove();gm_fundo.remove();
 editou = false;
 editou_caixa = false;
 GLoading.carregar({'ativar':false});
 if(componente == 'gpc_modal_imagens'){$("body").css({'overflow':''});}
 if(componente == 'gpc_modal'){
 ElementosBind('todos','reiniciar');
 setTimeout(function(){
 if(typeof gpc_controle['elementos_iniciados']['elemento'] == 'object'){
 
 if(Object.keys(gpc_controle['elementos_iniciados']).length){
 $.each(gpc_controle['elementos_iniciados'], function (i, elemento_iniciado){
 if(typeof gpc_controle['elementos_iniciados'][i].updateRect == 'function'){gpc_controle['elementos_iniciados'][i].updateRect();}
});
}
}
},25);
}
},200);
}
}
 function PulsarGM(id_gm){
 $('#'+id_gm).addClass('gm_pulsar');
 setTimeout(function(){$('#'+id_gm).removeClass('gm_pulsar');},100);
}
 $(function(){
 $('body').on('click','.gm_fundo',function(){if ($(this).attr('gm_fundo_acao') == 'pulsar'){PulsarGM($(this).attr('gm_id'));}else if ($(this).attr('gm_fundo_acao') == 'fechar'){FecharGM($(this).attr('gm_id'));}});
 $('body').on('click','.gm_fechar',function(){FecharGM($(this).attr('gm_id'));});
});
'use strict';

var GTooltip = function(){
 return{
 instalar :function(configuracao){
 
 if (configuracao.hasOwnProperty('elemento') == false){configuracao.elemento = '';}
 if (configuracao.hasOwnProperty('direcao') == false){configuracao.direcao = 'cima';}
 if (configuracao.direcao != 'cima' && configuracao.direcao != 'baixo' && configuracao.direcao != 'direita' && configuracao.direcao != 'esquerda'){configuracao.direcao = 'cima';}
 if (configuracao.elemento != ''){
 
 var elementos = document.querySelectorAll(configuracao.elemento);
 
 if (elementos.length){
 for (var i = 0;i < elementos.length;i++){
 elementos[i].addEventListener('mouseenter', function(){GTooltip.adicionar(this, configuracao.direcao);}, false);
 elementos[i].addEventListener('mouseout', function(){GTooltip.remover(this);}, false);
}
}
}
},
 adicionar :function(elemento, direcao){
 if (elemento.dataset.gtt != ''){
 
 var gtt = document.createElement("div");
 gtt.className = 'gtt_caixa gtt_caixa-'+direcao;
 gtt.innerHTML = '<span class="gtt_caixa-seta"></span><span class="gtt_caixa-conteudo">'+elemento.dataset.gtt+'</span>';
 document.body.appendChild(gtt);
 
 var pagina_offset = window.scrollY || window.pageYOffset;
 var elemento_offset = elemento.getBoundingClientRect();
 var gtt_width = parseFloat(getComputedStyle(gtt).width.replace("px", ""));
 var gtt_height = parseFloat(getComputedStyle(gtt).height.replace("px", ""));
 let caixa = document.querySelector('.gmf');
 let drawer = document.querySelector('#gpc-menu');
 let zindex = '';
 if(drawer != null){zindex = 9999999999999+1;}
 if(caixa != null){zindex = caixa.style.zIndex+1;}
 gtt.style.zIndex = zindex;
 
 if (direcao == 'cima'){
 
 gtt.style.top = (pagina_offset+(elemento_offset.top-gtt_height))-10+'px';
 gtt.style.left = (elemento_offset.left+(elemento.offsetWidth/2))-(gtt_width/2)+'px';
 
 var gtt_seta = gtt.querySelector('.gtt_caixa-seta');
 gtt_seta.style.zIndex = zindex;
 gtt_seta.style.bottom = '-10px';
 gtt_seta.style.left = ((gtt_width/2)-5)+'px';
}else if (direcao == 'baixo'){
 
 gtt.style.top = (pagina_offset+(elemento_offset.top+elemento.offsetHeight))+10+'px';
 gtt.style.left = (elemento_offset.left+(elemento.offsetWidth/2))-(gtt_width/2)+'px';
 
 var gtt_seta = gtt.querySelector('.gtt_caixa-seta');
 gtt_seta.style.zIndex = zindex;
 gtt_seta.style.top = '-10px';
 gtt_seta.style.left = ((gtt_width/2)-5)+'px';
}else if (direcao == 'esquerda'){
 
 gtt.style.top = (pagina_offset+(elemento_offset.top+(elemento.offsetHeight/2))-(gtt_height/2))+'px';
 gtt.style.left = (elemento_offset.left-gtt_width)-10+'px';
 
 var gtt_seta = gtt.querySelector('.gtt_caixa-seta');
 gtt_seta.style.zIndex = zindex;
 gtt_seta.style.right = '-10px';
 gtt_seta.style.top = ((gtt_height/2)-5)+'px';
}else if (direcao == 'direita'){
 
 gtt.style.top = (pagina_offset+(elemento_offset.top+(elemento.offsetHeight/2))-(gtt_height/2))+'px';
 gtt.style.left = (elemento_offset.left+elemento.offsetWidth)+10+'px';
 
 var gtt_seta = gtt.querySelector('.gtt_caixa-seta');
 gtt_seta.style.zIndex = zindex;
 gtt_seta.style.left = '-10px';
 gtt_seta.style.top = ((gtt_height/2)-5)+'px';
}
}
},
 remover :function(elemento){
 if (elemento.dataset.gtt != ''){
 
 var gtt = document.body.querySelector('.gtt_caixa');
 
 if(gtt != null || window.navigator.sayswho.toLowerCase().indexOf('ie') !== false){gtt.remove();}
}
}
};
}();'use strict';

var gsi_instancias ={};
var gsi_intervalo ={};
var timeout_resize_slider;

var GSlideImage = function(){
 return{
 iniciar:function(id){
 let instancias;
 if(id != undefined){instancias = document.querySelectorAll('#'+id+' .gsi');}
 else{instancias = document.querySelectorAll('.gsi');}
 if(instancias){
 for (let i = 0;i < instancias.length;i++){
 if(!instancias[i].querySelectorAll('.imagem').length){continue;}
 let slider, id_slider;
 slider = instancias[i].closest('.c, .conteudo');
 id_slider = 'gsi_'+slider.parentElement.getAttribute('id');
 if(gsi_intervalo.hasOwnProperty(id_slider)){
 GSlideImage.destruir(id_slider);
 GSlideImage.iniciar(slider.parentElement.getAttribute('id'));
 continue;
}
 instancias[i].setAttribute('id',id_slider);
 let mobile = window.innerWidth <= 800;
 let tempo = parseInt(slider.getAttribute('gpc-slide_tempo'));
 tempo = isNaN(tempo) ? 4000 :Math.min(15000,Math.max(1000,tempo));
 gsi_instancias[id_slider] ={
 'efeito' :'slide',
 'imagens' :[],
 'imagens_ordem' :[],
 'mobile' :mobile,
 'tempo' :tempo,
 'imagens_view' :parseInt(mobile && slider.getAttribute('gpc-slide_view_mobile') ? slider.getAttribute('gpc-slide_view_mobile') :slider.getAttribute('gpc-slide_view')),
 'imagens_margin' :parseInt(mobile && slider.getAttribute('gpc-slide_view_espaco_mobile') ? slider.getAttribute('gpc-slide_view_espaco_mobile') :slider.getAttribute('gpc-slide_view_espaco')),
 'autoplay' :(slider.getAttribute('gpc-slide_auto') == 'true' || slider.getAttribute('gpc-slide_auto') == true ? true :false),
 'transforms' :{},
 'total':(instancias[i].querySelectorAll('.imagem') ? instancias[i].querySelectorAll('.imagem').length :0),
 'slide':0,
 'tamanho':0,
 'touch_ativo':false,
 'touch_posicao_inicio':0,
 'touch_posicao_movendo':0,
 'touch_limite':0,
 'touch_slide':0,
 'touch_mover':false,
 'touch_arrastou':false,
};
 
 GSlideImage.imagens(id_slider,true);
 for (let x = 0;x < gsi_instancias[id_slider]['imagens'].length;x++){
 let elemento = instancias[i].querySelector('#'+gsi_instancias[id_slider]['imagens'][x]);
 elemento.setAttribute('posicao',x);
 elemento.style.transition = '0s linear';
 if(x == (gsi_instancias[id_slider]['imagens'].length-1) && gsi_instancias[id_slider]['imagens'].length > gsi_instancias[id_slider]['imagens_view']){elemento.style.transform = 'matrix(1, 0, 0, 1, '+(gsi_instancias[id_slider]['tamanho']*-1)+', 0)';}
 else{elemento.style.transform = 'matrix(1, 0, 0, 1, '+(gsi_instancias[id_slider]['transforms'][x])+', 0)';}
 if(x < gsi_instancias[id_slider]['imagens_view']){
 elemento.classList.add('ativo');
 elemento.style.opacity = 1;
}
}
 GSlideImage.imagens_ordem(id_slider);
 let reiniciar = false;
 if(gsi_instancias[id_slider]['imagens'].length < gsi_instancias[id_slider]['imagens_view']+2){
 let y = gsi_instancias[id_slider]['imagens'].length;
 for (let x = 0;x < gsi_instancias[id_slider]['imagens'].length;x++){
 let original = instancias[i].querySelector('#'+gsi_instancias[id_slider]['imagens'][x]);
 if(original){
 let clone = document.createElement("div");
 clone.setAttribute('id','clone_'+gsi_instancias[id_slider]['imagens'][x].replace('clone_','')+y);
 clone.classList.add('gsi_clone','imagem');
 clone.setAttribute('posicao',gsi_instancias[id_slider]['imagens'].length);
 clone.style.opacity=0;
 clone.setAttribute('gsi_origem',(original.getAttribute('gsi_origem') ? original.getAttribute('gsi_origem') :original.getAttribute('id')));
 clone.style.backgroundImage = window.getComputedStyle(original)['backgroundImage'];
 clone.style.width = ((100-gsi_instancias[id_slider]['imagens_margin'])/gsi_instancias[id_slider]['imagens_view'])+'%';
 clone.style.transform = 'matrix(1, 0, 0, 1, '+(gsi_instancias[id_slider]['transforms'][gsi_instancias[id_slider]['imagens_view']])+', 0)';
 let link_original = original.querySelector(':scope > a.gsi_link');
 if(link_original){clone.appendChild(link_original.cloneNode(true));}
 instancias[i].querySelector('.gsi_imagens').appendChild(clone);
}
 y++;
}
 reiniciar = true;
}
 if(reiniciar){
 GSlideImage.destruir(id_slider,false);
 GSlideImage.iniciar(slider.parentElement.getAttribute('id'));
 continue;
}
 
 let proximo = instancias[i].querySelector('.gsi_proximo');
 if(proximo){
 proximo.addEventListener('click',function(e){GSlideImage.acao(proximo.closest('.gsi').getAttribute('id'),'proximo', e);},false);
 if(gsi_instancias[id_slider]['imagens'].length <= gsi_instancias[id_slider]['imagens_view']){proximo.style.pointerEvents = 'none';}
}
 let anterior = instancias[i].querySelector('.gsi_anterior');
 if(anterior){
 anterior.addEventListener('click',function(e){GSlideImage.acao(anterior.closest('.gsi').getAttribute('id'),'anterior', e);},false);
 if(gsi_instancias[id_slider]['imagens'].length <= gsi_instancias[id_slider]['imagens_view']){anterior.style.pointerEvents = 'none';}
}
 let touch = instancias[i].querySelector('.gsi_imagens');
 if(touch){
 touch.addEventListener('mousedown',function(e){GSlideImage.acao(touch.closest('.gsi').getAttribute('id'),'touch',e)},false);
 touch.addEventListener('mousemove',function(e){GSlideImage.acao(touch.closest('.gsi').getAttribute('id'),'touch',e);},false);
 touch.addEventListener('mouseleave',function(e){GSlideImage.acao(touch.closest('.gsi').getAttribute('id'),'touch',e);},false);
 touch.addEventListener('mouseup',function(e){GSlideImage.acao(touch.closest('.gsi').getAttribute('id'),'touch',e);},false);
 touch.addEventListener('touchstart',function(e){GSlideImage.acao(touch.closest('.gsi').getAttribute('id'),'touch',e)},false);
 touch.addEventListener('touchmove',function(e){GSlideImage.acao(touch.closest('.gsi').getAttribute('id'),'touch',e);},false);
 touch.addEventListener('touchleave',function(e){GSlideImage.acao(touch.closest('.gsi').getAttribute('id'),'touch',e)},false);
 touch.addEventListener('touchcancel',function(e){GSlideImage.acao(touch.closest('.gsi').getAttribute('id'),'touch',e)},false);
 touch.addEventListener('touchend',function(e){GSlideImage.acao(touch.closest('.gsi').getAttribute('id'),'touch',e)},false);
 touch.addEventListener('click',function(e){let alvo = touch.closest('.gsi');let gid = alvo ? alvo.getAttribute('id') : null;if(gid && gsi_instancias[gid] && gsi_instancias[gid]['touch_arrastou']){gsi_instancias[gid]['touch_arrastou'] = false;e.preventDefault();e.stopPropagation();}},true);
}
 
 if(gsi_instancias[id_slider]['autoplay'] && gsi_instancias[id_slider]['imagens'].length > gsi_instancias[id_slider]['imagens_view']){gsi_intervalo[id_slider] = setInterval(function(){GSlideImage.acao(id_slider);},(gsi_instancias[id_slider]['tempo']+i));}
 else if(!gsi_instancias[id_slider]['autoplay'] && gsi_intervalo.hasOwnProperty(id_slider)){
 gsi_instancias[id_slider]['autoplay'] = false;
 clearInterval(gsi_intervalo[id_slider]);
 delete gsi_intervalo[id_slider];
}
}
}
},
 destruir:function(id,excluir_clone){
 
 if(excluir_clone == undefined){excluir_clone = true;}
 if(id != undefined && id != ''){
 if(gsi_instancias.hasOwnProperty(id)){
 
 if(gsi_intervalo.hasOwnProperty(id)){
 gsi_intervalo[id] = clearInterval(gsi_intervalo[id]);
 delete gsi_intervalo[id];
}
 
 let instancia = document.querySelector("#"+id);
 if(instancia){
 
 let ativos = instancia.querySelectorAll('.ativo');
 if(ativos.length){
 for (let x = 0;x < ativos.length;x++){
 ativos[x].classList.remove("ativo");
 ativos[x].style.opacity = 0;
 ativos[x].style.display = '';
 ativos[x].style.transform = '';
 ativos[x].style.transition = '';
}
}
 
 if(excluir_clone){
 let clones = instancia.querySelectorAll('.gsi_clone');
 if(clones.length){for (let x = 0;x < clones.length;x++){clones[x].remove();}}
}
 
 instancia.removeAttribute('id');
}
 
 delete gsi_instancias[id];
}
}else{
 
 let instancias = document.querySelectorAll(".gsi");
 if (instancias.length){for (let i = 0;i < instancias.length;i++){if(instancias[i].id != '' && instancias[i].id != undefined){GSlideImage.destruir(instancias[i].id);}}}
}
},
 pausar:function(id){
 
 let instancias;
 if(id != undefined){instancias = document.querySelectorAll('#'+id);}
 else{instancias = document.querySelectorAll('.gsi');}
 for (let i = 0;i < instancias.length;i++){
 let id_slider = instancias[i].getAttribute('id');
 if(gsi_intervalo.hasOwnProperty(id_slider)){
 gsi_intervalo[id_slider] = clearInterval(gsi_intervalo[id_slider]);
 delete gsi_intervalo[id_slider];
}
}
},
 reiniciar:function(id){
 let instancias;
 if(id != undefined){instancias = document.querySelectorAll('#'+id);}
 else{instancias = document.querySelectorAll('.gsi');}
 if(instancias){
 
 for (let i = 0;i < instancias.length;i++){
 if(instancias[i]){
 let id_slider = instancias[i].getAttribute('id');
 GSlideImage.destruir(id_slider);
 GSlideImage.iniciar(instancias[i].parentElement.getAttribute('id'));
}
}
}
},
 imagens:function(id_slider, atualizar){
 let instancias;
 if(atualizar == undefined){atualizar = false;}
 if(id_slider != undefined){instancias = document.querySelectorAll('#'+id_slider);}
 else{instancias = document.querySelectorAll('.gsi');}
 if(instancias){
 for (let i = 0;i < instancias.length;i++){
 if(instancias[i]){
 if(!instancias[i].querySelectorAll('.imagem').length){continue;}
 let id = instancias[i].getAttribute('id');
 let imagens = instancias[i].querySelectorAll('.imagem');
 let elemento;
 let width = parseFloat(window.getComputedStyle(instancias[i])['width'])/gsi_instancias[id]['imagens_view'];
 gsi_instancias[id]['tamanho'] = width;
 gsi_instancias[id]['margin'] = (gsi_instancias[id]['imagens_margin'] > 0 ? gsi_instancias[id]['imagens_margin'] :0);
 for (let x = 0;x < imagens.length;x++){
 elemento = imagens[x];
 if(elemento.classList.contains('ativo')){elemento.style.opacity = 1;}
 else{elemento.style.opacity = 0;}
 if(atualizar){elemento.style.transition = '0s linear';}
 elemento.style.width = ((100-gsi_instancias[id]['imagens_margin'])/gsi_instancias[id]['imagens_view'])+'%';
 gsi_instancias[id]['imagens'][x] = elemento.getAttribute('id');
}
 
 if(gsi_instancias[id]['imagens_view'] == 3){
 for (let x = -1;x <= gsi_instancias[id]['imagens_view'];x++){
 if(x == gsi_instancias[id]['imagens_view']){
 gsi_instancias[id]['transforms'][x] = (gsi_instancias[id]['tamanho']*x)+(gsi_instancias[id]['tamanho']*((gsi_instancias[id]['margin']*1.5)/100));
}else if(x == 0){gsi_instancias[id]['transforms'][x]= 0;}
 else{
 if(x == -1){gsi_instancias[id]['transforms'][x]= (gsi_instancias[id]['tamanho']*x)-(gsi_instancias[id]['tamanho']*((gsi_instancias[id]['margin']*.5)/100));}
 else if(x == 1){gsi_instancias[id]['transforms'][x]= (gsi_instancias[id]['tamanho']*x)+(gsi_instancias[id]['tamanho']*((gsi_instancias[id]['margin']*.5)/100));}
 else{gsi_instancias[id]['transforms'][x]= (gsi_instancias[id]['tamanho']*x)+(gsi_instancias[id]['tamanho']*(gsi_instancias[id]['margin']/100));}
}
}
}else{
 for (let x = -1;x <= gsi_instancias[id]['imagens_view'];x++){
 if(x == gsi_instancias[id]['imagens_view']){gsi_instancias[id]['transforms'][x]= (gsi_instancias[id]['tamanho']*x)+((gsi_instancias[id]['tamanho']*2)*(gsi_instancias[id]['margin']/100));}
 else if(x == 0){gsi_instancias[id]['transforms'][x]= 0;}
 else{
 if(x == -1){gsi_instancias[id]['transforms'][x]= (gsi_instancias[id]['tamanho']*x)-(gsi_instancias[id]['tamanho']*(gsi_instancias[id]['margin']/100));}
 else{gsi_instancias[id]['transforms'][x]= (gsi_instancias[id]['tamanho']*x)+(gsi_instancias[id]['tamanho']*(gsi_instancias[id]['margin']/100));}
}
}
}
 
 for (let y = 0;y < gsi_instancias[id]['imagens_ordem'].length;y++){
 for (let x = 0;x < imagens.length;x++){
 if(gsi_instancias[id]['imagens_ordem'][y] == imagens[x].getAttribute('id')){
 imagens[x].style.opacity = 1;
 imagens[x].style.transform = 'matrix(1, 0, 0, 1, '+gsi_instancias[id]['transforms'][y-1]+', 0)';
 break;
}
}
}
}
}
}
},
 imagens_ordem:function(id){
 let instancia = document.querySelector("#"+id);
 if(instancia){
 if(!instancia.querySelectorAll('.imagem').length){return;}
 let elementos_mostrando = instancia.querySelectorAll('.ativo'),elementos = [];
 for (let i = 0;i < elementos_mostrando.length;i++){
 if(elementos.length){
 if(parseInt(instancia.querySelector('#'+elementos[(elementos.length-1)]).getAttribute('posicao')) < parseInt(elementos_mostrando[i].getAttribute('posicao'))){elementos.push(elementos_mostrando[i].getAttribute('id'));}
 else{elementos.unshift(elementos_mostrando[i].getAttribute('id'));}
}else{elementos[0]=elementos_mostrando[i].getAttribute('id');}
}
 
 if(elementos.length){
 let anterior, proximo, posicao = instancia.querySelector('#'+elementos[(elementos.length-1)]).getAttribute('posicao'), atual_teste = instancia.querySelector('#'+elementos[(elementos.length-1)]), continuar = true,x = 0;
 while (continuar){
 if(atual_teste.nextSibling){
 atual_teste = atual_teste.nextSibling;
}else{atual_teste = instancia.querySelector(".gsi_imagens .imagem:first-child");}
 if(!atual_teste.classList.contains('ativo') || x == (gsi_instancias[id]['total']-1)){
 continuar = false;
 proximo = atual_teste;
}
 x++;
}
 elementos.push(proximo.getAttribute('id'));
 
 posicao = instancia.querySelector('#'+elementos[0]).getAttribute('posicao');
 atual_teste = instancia.querySelector('#'+elementos[0]);
 continuar = true;
 x = 0;
 while (continuar){
 if(atual_teste.previousSibling){atual_teste = atual_teste.previousSibling;}
 else{atual_teste = instancia.querySelector(".gsi_imagens div:last-child");}
 if(!atual_teste.classList.contains('ativo') || x == (gsi_instancias[id]['total']-1)){
 continuar = false;
 anterior = atual_teste;
}
 x++;
}
 elementos.unshift(anterior.getAttribute('id'));
 
 let elementos_ordem = [];
 if(gsi_instancias[id]['imagens_view'] == 3){
 if(parseInt(instancia.querySelector('#'+elementos[3]).getAttribute('posicao')) == gsi_instancias[id]['total']-1 && parseInt(instancia.querySelector('#'+elementos[1]).getAttribute('posicao')) == 0){
 elementos_ordem[0] = elementos[0];
 if(proximo.getAttribute('posicao') == '1'){
 elementos_ordem[1] = elementos[2];
 elementos_ordem[2] = elementos[3];
 elementos_ordem[3] = elementos[1];
}else if(proximo.getAttribute('posicao') == '2'){
 elementos_ordem[1] = elementos[3];
 elementos_ordem[2] = elementos[1];
 elementos_ordem[3] = elementos[2];
}
 elementos_ordem[4] = elementos[4];
}else{elementos_ordem = elementos;}
}else if(gsi_instancias[id]['imagens_view'] == 2){
 if(parseInt(instancia.querySelector('#'+elementos[2]).getAttribute('posicao')) == gsi_instancias[id]['total']-1 && parseInt(instancia.querySelector('#'+elementos[1]).getAttribute('posicao')) == 0){
 elementos_ordem[0] = elementos[0];
 elementos_ordem[1] = elementos[2];
 elementos_ordem[2] = elementos[1];
 elementos_ordem[3] = elementos[3];
}else{elementos_ordem = elementos;}
}else{elementos_ordem = elementos;}
 gsi_instancias[id]['imagens_ordem'] = elementos_ordem;
}
}
},
 acao:function(id,acao,evento){
 if(evento == undefined){evento = null;}
 else{
 if(evento.type.substr(0,5) != 'touch' || (evento.type == 'touchmove' && gsi_instancias[id]['touch_posicao_movendo'] != 0)){
 evento.preventDefault();
 evento.stopPropagation();
}
}
 if(acao == undefined){acao = 'proximo';}
 let instancia = document.querySelector("#"+id);
 if(instancia){
 
 let clones = instancia.querySelectorAll('.gsi_clone');
 for (let c = 0;c < clones.length;c++){
 if(clones[c].style.backgroundImage && clones[c].style.backgroundImage != 'none'){continue;}
 let origem = instancia.querySelector('#'+clones[c].getAttribute('gsi_origem'));
 if(origem){clones[c].style.backgroundImage = window.getComputedStyle(origem)['backgroundImage'];}
}
 
 let proximo = instancia.querySelector('.gsi_proximo');
 let anterior = instancia.querySelector('.gsi_anterior');
 if(acao == 'proximo' || acao == 'anterior'){
 if(proximo){proximo.style.pointerEvents = 'none';}
 if(anterior){anterior.style.pointerEvents = 'none';}
 instancia.querySelector('.gsi_imagens').style.pointerEvents = 'none';
}
 let tempo = 400;
 
 if(gsi_instancias[id]['autoplay']){
 clearInterval(gsi_intervalo[id]);
 delete gsi_intervalo[id];
}
 
 if (acao == 'anterior'){
 if(gsi_instancias[id]['imagens_ordem'][0] == gsi_instancias[id]['imagens_ordem'][(gsi_instancias[id]['imagens_view']+1)]){
 let ultimo = instancia.querySelector('#'+gsi_instancias[id]['imagens_ordem'][0]);
 if(ultimo){
 ultimo.style.transition = '0s linear';
 ultimo.style.opacity = 0;
 ultimo.style.transform = 'matrix(1, 0, 0, 1, '+gsi_instancias[id]['transforms'][-1]+', 0)';
}
}
 if(gsi_instancias[id]['efeito'] == 'fade'){
 let elemento_mover;
 for (let i = 0;i <= (gsi_instancias[id]['imagens_view']+1);i++){
 elemento_mover = instancia.querySelector('#'+gsi_instancias[id]['imagens_ordem'][i]);
 if(elemento_mover){
 elemento_mover.style.transition = 'opacity '+((tempo*40)/100).toFixed(2)+'ms linear';
 elemento_mover.style.opacity = 0;
}
}
}
 
 let elemento_mover;
 for (let i = 0;i <= (gsi_instancias[id]['imagens_view']+1);i++){
 if(i < (gsi_instancias[id]['imagens_view'] + 1) && (gsi_instancias[id]['imagens_ordem'][0] != gsi_instancias[id]['imagens_ordem'][i] || i == 0)){
 elemento_mover = instancia.querySelector('#'+gsi_instancias[id]['imagens_ordem'][i]);
 if(elemento_mover){
 elemento_mover.style.transition = (gsi_instancias[id]['efeito'] == 'fade' ? 'opacity' :'transform')+' '+tempo+'ms linear';
 elemento_mover.classList.add('ativo');
 if(i == gsi_instancias[id]['imagens_view']){elemento_mover.classList.remove('ativo');}
 if(i > gsi_instancias[id]['imagens_view']){elemento_mover.style.transform = 'matrix(1, 0, 0, 1, '+gsi_instancias[id]['transforms'][gsi_instancias[id]['imagens_view']]+', 0)';}
 else{elemento_mover.style.transform = 'matrix(1, 0, 0, 1, '+gsi_instancias[id]['transforms'][i]+', 0)';}
 elemento_mover.style.opacity = 1;
}
}
}
 
}else if(acao == 'proximo'){
 if(gsi_instancias[id]['imagens_ordem'][0] == gsi_instancias[id]['imagens_ordem'][(gsi_instancias[id]['imagens_view']+1)]){
 let ultimo = instancia.querySelector('#'+gsi_instancias[id]['imagens_ordem'][(gsi_instancias[id]['imagens_view']+1)]);
 if(ultimo){
 ultimo.style.transition = '0s linear';
 ultimo.style.opacity = 0;
 ultimo.style.transform = 'matrix(1, 0, 0, 1, '+gsi_instancias[id]['transforms'][gsi_instancias[id]['imagens_view']]+', 0)';
}
}
 if(gsi_instancias[id]['efeito'] == 'fade'){
 let elemento_mover;
 for (let i = 0;i <= (gsi_instancias[id]['imagens_view']+1);i++){
 elemento_mover = instancia.querySelector('#'+gsi_instancias[id]['imagens_ordem'][i]);
 if(elemento_mover){
 elemento_mover.style.transition = 'opacity '+((tempo*40)/100).toFixed(2)+'ms linear';
 elemento_mover.style.opacity = 0;
}
}
}
 
 let elemento_mover;
 for (let i = 0;i <= (gsi_instancias[id]['imagens_view']+1);i++){
 elemento_mover = instancia.querySelector('#'+gsi_instancias[id]['imagens_ordem'][i]);
 if(elemento_mover){
 elemento_mover.style.transition = (gsi_instancias[id]['efeito'] == 'fade' ? 'opacity' :'transform')+' '+tempo+'ms linear';
 if(i <= 1){elemento_mover.style.transform = 'matrix(1, 0, 0, 1, '+gsi_instancias[id]['transforms'][-1]+', 0)';}
 else{elemento_mover.style.transform = 'matrix(1, 0, 0, 1, '+gsi_instancias[id]['transforms'][(i-2)]+', 0)';}
 if(i <= 1){elemento_mover.classList.remove('ativo');}
 else{elemento_mover.classList.add('ativo');}
 elemento_mover.style.opacity = 1;
}
}
 
}else if(acao == 'touch'){
 if((evento.type == 'mousedown' && evento.buttons == 1) || evento.type == 'touchstart'){
 gsi_instancias[id]['touch_ativo'] = true;
 gsi_instancias[id]['touch_arrastou'] = false;
 instancia.querySelector(".gsi_imagens").classList.add('gsi_imagens_drag');
 if(gsi_instancias[id]['touch_mover']){clearTimeout(gsi_instancias[id]['touch_slide']);}
 gsi_instancias[id]['touch_ativo'] = true;
 
 instancia.querySelector(".gsi_proximo").style.pointerEvents = 'none';
 instancia.querySelector(".gsi_anterior").style.pointerEvents = 'none';
 instancia.querySelector(".gsi_proximo").style.opacity = 0;
 instancia.querySelector(".gsi_anterior").style.opacity = 0;
 
 gsi_instancias[id]['touch_mover'] = true;
 gsi_instancias[id]['touch_limite'] = (instancia.getClientRects()[0]['width']*.5);
 
 if (evento.type === "touchstart"){gsi_instancias[id]['touch_posicao_inicio'] = (evento.touches[0].clientX-gsi_instancias[id]['touch_posicao_inicio']);}
 else{gsi_instancias[id]['touch_posicao_inicio'] = evento.clientX - gsi_instancias[id]['touch_posicao_inicio'];}
}else if (evento.type == 'mousemove' || evento.type == 'touchmove'){
 if(gsi_instancias[id]['touch_ativo'] && gsi_instancias[id]['touch_mover']){
 
 if (evento.type === "touchmove"){
 if(evento.touches[0].clientX==gsi_instancias[id]['touch_posicao_inicio']){gsi_instancias[id]['touch_posicao_movendo'] = 0;}
 else{
 gsi_instancias[id]['touch_posicao_movendo'] = Math.log(Math.abs(evento.touches[0].clientX - gsi_instancias[id]['touch_posicao_inicio']));
 if(evento.touches[0].clientX - gsi_instancias[id]['touch_posicao_inicio'] < 0){gsi_instancias[id]['touch_posicao_movendo'] = (gsi_instancias[id]['touch_posicao_movendo']*-1);}
 gsi_instancias[id]['touch_posicao_movendo'] += (evento.touches[0].clientX-gsi_instancias[id]['touch_posicao_inicio'])*.55;
}
}else{
 if(evento.clientX==gsi_instancias[id]['touch_posicao_inicio']){gsi_instancias[id]['touch_posicao_movendo'] = 0;}
 else{
 gsi_instancias[id]['touch_posicao_movendo'] = Math.log(Math.abs(evento.clientX-gsi_instancias[id]['touch_posicao_inicio']));
 if(evento.clientX - gsi_instancias[id]['touch_posicao_inicio'] < 0){gsi_instancias[id]['touch_posicao_movendo'] = (gsi_instancias[id]['touch_posicao_movendo']*-1);}
 gsi_instancias[id]['touch_posicao_movendo'] += (evento.clientX-gsi_instancias[id]['touch_posicao_inicio'])*.55;
 
}
}
 if(Math.abs(gsi_instancias[id]['touch_posicao_movendo']) > 4){gsi_instancias[id]['touch_arrastou'] = true;}
 if(gsi_instancias[id]['touch_posicao_movendo'] > 0){
 for (let i = 0;i <= (gsi_instancias[id]['imagens_view']+1);i++){
 let elemento;
 elemento = instancia.querySelector('#'+gsi_instancias[id]['imagens_ordem'][i]);
 elemento.style.opacity = 1;
 elemento.style.transition = '';
 elemento.style.transform = 'matrix(1, 0, 0, 1, '+(gsi_instancias[id]['transforms'][(i-1)]+gsi_instancias[id]['touch_posicao_movendo'])+',0)';
}
}else{
 for (let i = 0;i <= (gsi_instancias[id]['imagens_view']+1);i++){
 let elemento;
 elemento = instancia.querySelector('#'+gsi_instancias[id]['imagens_ordem'][i]);
 elemento.style.opacity = 1;
 elemento.style.transition = '';
 elemento.style.transform = 'matrix(1, 0, 0, 1, '+(gsi_instancias[id]['transforms'][(i-1)]+gsi_instancias[id]['touch_posicao_movendo'])+',0)';
}
}
}
}else{
 instancia.querySelector(".gsi_imagens").classList.remove('gsi_imagens_drag');
 if(gsi_instancias[id]['touch_ativo'] && gsi_instancias[id]['touch_mover']){
 let elemento;
 if(gsi_instancias[id]['touch_posicao_movendo'] >= ((gsi_instancias[id]['tamanho']*gsi_instancias[id]['imagens_view'])/6)){
 for (let i = 0;i <= (gsi_instancias[id]['imagens_view']+1);i++){
 elemento = instancia.querySelector('#'+gsi_instancias[id]['imagens_ordem'][i]);
 elemento.style.opacity = 1;
 elemento.classList.add('ativo');
 elemento.style.transition = 'transform 400ms linear';
 if (i >= gsi_instancias[id]['imagens_view']){
 elemento.classList.remove('ativo');
 elemento.style.transform = 'matrix(1, 0, 0, 1, '+gsi_instancias[id]['transforms'][gsi_instancias[id]['imagens_view']]+', 0)';
}else{elemento.style.transform = 'matrix(1, 0, 0, 1, '+gsi_instancias[id]['transforms'][i]+', 0)';}
}
}else if (gsi_instancias[id]['touch_posicao_movendo'] <= (((gsi_instancias[id]['tamanho']*gsi_instancias[id]['imagens_view'])/6)*-1)){
 for (let i = 0;i <= (gsi_instancias[id]['imagens_view']+1);i++){
 elemento = instancia.querySelector('#'+gsi_instancias[id]['imagens_ordem'][i]);
 elemento.style.transition = 'transform 400ms linear';
 elemento.style.opacity = 1;
 if(i <= 1){
 elemento.classList.remove('ativo');
 elemento.style.transform = 'matrix(1, 0, 0, 1, '+gsi_instancias[id]['transforms'][-1]+', 0)';
}else{
 elemento.classList.add('ativo');
 elemento.style.transform = 'matrix(1, 0, 0, 1, '+gsi_instancias[id]['transforms'][i-2]+', 0)';
}
}
}else{
 for (let i = 0;i <= (gsi_instancias[id]['imagens_view']+1);i++){
 elemento = instancia.querySelector('#'+gsi_instancias[id]['imagens_ordem'][i]);
 elemento.style.transition = 'transform 400ms linear';
 elemento.style.opacity = 1;
 if(i == 0){
 elemento.classList.remove('ativo');
 elemento.style.transform = 'matrix(1, 0, 0, 1, '+gsi_instancias[id]['transforms'][-1]+', 0)';
}else if(i == (gsi_instancias[id]['imagens_view']+1)){
 elemento.classList.remove('ativo');
 elemento.style.transform = 'matrix(1, 0, 0, 1, '+gsi_instancias[id]['transforms'][gsi_instancias[id]['imagens_view']]+', 0)';
}else{
 elemento.classList.add('ativo');
 elemento.style.transform = 'matrix(1, 0, 0, 1, '+gsi_instancias[id]['transforms'][i-1]+', 0)';
}
}
}
 gsi_instancias[id]['touch_slide'] = setTimeout(function(){
 GSlideImage.imagens_ordem(id);
 let ultimo = instancia.querySelector('#'+gsi_instancias[id]['imagens_ordem'][(gsi_instancias[id]['imagens_view']+1)]);
 ultimo.style.transition = '0s';
 ultimo.classList.remove('ativo');
 ultimo.style.opacity = 0;
 ultimo.style.transform = 'matrix(1, 0, 0, 1, '+gsi_instancias[id]['transforms'][gsi_instancias[id]['imagens_view']]+',0)';
 ultimo = instancia.querySelector('#'+gsi_instancias[id]['imagens_ordem'][0]);
 ultimo.style.transition = '0s';
 ultimo.classList.remove('ativo');
 ultimo.style.opacity = 0;
 ultimo.style.transform = 'matrix(1, 0, 0, 1, '+gsi_instancias[id]['transforms'][-1]+',0)';
 gsi_instancias[id]['touch_mover'] = false;
},tempo);
}
 instancia.querySelector(".gsi_imagens").style.pointerEvents = '';
 gsi_instancias[id]['touch_ativo'] = false;
 gsi_instancias[id]['touch_posicao_inicio'] = 0;
 gsi_instancias[id]['touch_posicao_movendo'] = 0;
 if(proximo && gsi_instancias[id]['imagens'].length > gsi_instancias[id]['imagens_view']){
 proximo.style.pointerEvents = '';
 proximo.style.opacity = '';
}
 if(anterior && gsi_instancias[id]['imagens'].length > gsi_instancias[id]['imagens_view']){
 anterior.style.pointerEvents = '';
 anterior.style.opacity = '';
}
}
}
 if(acao != 'touch'){
 let tempo_touch = (parseFloat(150)*2+parseFloat((((150*45)/100).toFixed(0))));
 gsi_instancias[id]['slide'] = setTimeout(function(){
 GSlideImage.imagens_ordem(id);
 if(acao == 'proximo'){
 let ultimo = instancia.querySelector('#'+gsi_instancias[id]['imagens_ordem'][(gsi_instancias[id]['imagens_view']+1)]);
 if(ultimo){
 ultimo.style.transition = '0s linear';
 ultimo.classList.remove('ativo');
 ultimo.style.opacity = 0;
 ultimo.style.transform = 'matrix(1, 0, 0, 1, '+gsi_instancias[id]['transforms'][gsi_instancias[id]['imagens_view']]+', 0)';
}
 if(gsi_instancias[id]['imagens_ordem'][0] != gsi_instancias[id]['imagens_ordem'][(gsi_instancias[id]['imagens_view']+1)]){
 ultimo = instancia.querySelector('#'+gsi_instancias[id]['imagens_ordem'][0]);
 if(ultimo){
 ultimo.style.transition = '0s linear';
 ultimo.classList.remove('ativo');
 ultimo.style.opacity = 0;
 ultimo.style.transform = 'matrix(1, 0, 0, 1, '+gsi_instancias[id]['transforms'][-1]+', 0)';
}
}
}else{
 let ultimo = instancia.querySelector('#'+gsi_instancias[id]['imagens_ordem'][(gsi_instancias[id]['imagens_view']+1)]);
 if(ultimo){
 ultimo.style.transition = '0s linear';
 ultimo.classList.remove('ativo');
 ultimo.style.opacity = 0;
}
 if(gsi_instancias[id]['imagens_ordem'][0] != gsi_instancias[id]['imagens_ordem'][(gsi_instancias[id]['imagens_view']+1)]){
 if(ultimo){ultimo.style.transform = 'matrix(1, 0, 0, 1, '+gsi_instancias[id]['transforms'][gsi_instancias[id]['imagens_view']]+', 0)';}
 ultimo = instancia.querySelector('#'+gsi_instancias[id]['imagens_ordem'][0]);
 if(ultimo){
 ultimo.style.transition = '0s linear';
 ultimo.classList.remove('ativo');
 ultimo.style.opacity = 0;
 ultimo.style.transform = 'matrix(1, 0, 0, 1, '+gsi_instancias[id]['transforms'][-1]+', 0)';
}
}else{if(ultimo){ultimo.style.transform = 'matrix(1, 0, 0, 1, '+gsi_instancias[id]['transforms'][-1]+', 0)';}}
}
 if(proximo && gsi_instancias[id]['imagens'].length > gsi_instancias[id]['imagens_view']){proximo.style.pointerEvents = '';}
 if(anterior && gsi_instancias[id]['imagens'].length > gsi_instancias[id]['imagens_view']){anterior.style.pointerEvents = '';}
 instancia.querySelector('.gsi_imagens').style.pointerEvents = '';
},tempo_touch);
}
 
 if(gsi_instancias[id]['autoplay']){gsi_intervalo[id] = setInterval(function(){GSlideImage.acao(id);},gsi_instancias[id]['tempo']);}
}else{
 
 if(gsi_instancias.hasOwnProperty(id)){
 if(gsi_instancias[id]['autoplay']){
 clearInterval(gsi_intervalo[id]);
 delete gsi_intervalo[id];
}
}
}
}
}
}();
$(function(){
 GSlideImage.iniciar();
 window.addEventListener('resize', function(e){
 
 e.preventDefault();
 e.stopPropagation();
 
 var altura = window.innerHeight, largura = window.innerWidth;
 if(timeout_resize_slider){clearTimeout(timeout_resize_slider);timeout_resize_slider = null;}
 timeout_resize_slider = setTimeout(function(){
 if(altura == window.innerHeight && largura == window.innerWidth){
 let instancias = document.querySelectorAll(".gsi");
 if(instancias){
 for (let i = 0;i < instancias.length;i++){
 if(instancias[i].getAttribute('id') != '' && instancias[i].getAttribute('id') != null && instancias[i].getAttribute('id') != undefined){
 if(gsi_instancias[instancias[i].getAttribute('id')] && gsi_instancias[instancias[i].getAttribute('id')]['mobile'] != (window.innerWidth <= 800)){
 let id_wrapper = instancias[i].closest('.c, .conteudo').parentElement.getAttribute('id');
 GSlideImage.destruir(instancias[i].getAttribute('id'));
 GSlideImage.iniciar(id_wrapper);
}else{GSlideImage.imagens(instancias[i].getAttribute('id'),true);}
}
 else{GSlideImage.iniciar(instancias[i].closest('.c, .conteudo').getAttribute('id'));}
}
}
}
},500);
});
});
var gqa_status = false;
var gqa_fila = [];
var gqa_executando = false;

function ControlarFilaGQA(){
 
 if (gqa_executando){clearTimeout(gqa_executando);}
 
 gqa_executando = setInterval(function(){ExecutarFilaGQA();}, (document.hidden) ? 8000 :100);
}



function AdicionarFilaGQA(parametros){
 
 if (parametros.hasOwnProperty('verbo') == false){parametros.verbo = 'POST';}
 if (parametros.hasOwnProperty('url') == false){return false;}
 if (parametros.hasOwnProperty('uri') == false){parametros.uri = '';}
 else{
 if(typeof parametros.uri == 'object' || typeof parametros.uri == 'array'){
 parametros.uri = FormatarUriGQA(parametros.uri);
}
}
 if (parametros.hasOwnProperty('extensao') == false){parametros.extensao = 'json';}
 if (parametros.hasOwnProperty('prioridade') == false){parametros.prioridade = 'baixa';}
 if (parametros.hasOwnProperty('carregar') == false){parametros.carregar = false;}
 if (parametros.hasOwnProperty('timeout') == false){parametros.timeout = 10000;}
 
 if (parametros.prioridade == 'alta'){
 
 EnviarAjaxGQA(parametros);
}else if (parametros.prioridade == 'media'){
 
 gqa_fila.unshift([parametros]);
}else if (parametros.prioridade == 'baixa'){
 
 gqa_fila.push([parametros]);
}
}
function ExecutarFilaGQA(){
 if (gqa_status == false && gqa_fila.length){
 
 var proximo = gqa_fila.shift();
 
 gqa_status = true;
 
 EnviarAjaxGQA(proximo[0])
}
}
function EnviarAjaxGQA(parametros){
 
 if (parametros.hasOwnProperty('verbo') == false){parametros.verbo = 'POST';}
 if (parametros.hasOwnProperty('url') == false){return false;}
 if (parametros.hasOwnProperty('uri') == false){parametros.uri = '';}
 if (parametros.hasOwnProperty('extensao') == false){parametros.extensao = 'json';}
 if (parametros.hasOwnProperty('prioridade') == false){parametros.prioridade = 'baixa';}
 if (parametros.hasOwnProperty('carregar') == false){parametros.carregar = false;}
 if (parametros.hasOwnProperty('timeout') == false){parametros.timeout = 10000;}
 if (parametros.hasOwnProperty('externo') == false){parametros.externo = false;}
 if (parametros.hasOwnProperty('funcao_erro') == false){parametros.funcao_erro = '';}
 if (parametros.hasOwnProperty('funcao_sucesso') == false){parametros.funcao_sucesso = '';}
 
 if (parametros.carregar == true){GLoading.carregar({'ativar':true});}
 
 if (parametros.verbo == 'POST'){
 var url = parametros.url;
 var dados = parametros.uri;
}else{
 if (parametros.uri){
 var url = parametros.url+'?'+parametros.uri;
}else{var url = parametros.url;}
 var dados = '';
}
 
 var requisicao = new XMLHttpRequest();
 requisicao.open(parametros.verbo, url, true);
 requisicao.timeout = parametros.timeout;
 if (parametros.extensao){requisicao.responseType = parametros.extensao;}
 requisicao.withCredentials = true;
 requisicao.overrideMimeType("application/"+parametros.extensao);
 if (parametros.verbo == 'POST'){
 requisicao.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded');
}
 if (parametros.externo){
 requisicao.withCredentials = false;
 requisicao.setRequestHeader('Content-Type', "application/json");
 requisicao.setRequestHeader('Access-Control-Allow-Origin', '*');
 requisicao.setRequestHeader('Access-Control-Allow-Headers', "*");
 requisicao.setRequestHeader('Access-Control-Allow-Methods', 'POST, GET, PUT, DELETE, OPTIONS');
}
 requisicao.onreadystatechange = function(){
 if (this.readyState == 4){
 if (this.status >= 200 && this.status < 400){
 
 if (this.responseType == 'json'){
 var resposta = this.response;
}else if (this.responseType == 'text' || this.responseType == ''){
 var resposta = this.responseText;
}else{
 var resposta = this.response;
}
 
 if (parametros.funcao_sucesso){parametros.funcao_sucesso(resposta);}
 
 GLoading.carregar({'ativar':false});
 
 gqa_status = false;
}else{
 
 if (parametros.funcao_erro){parametros.funcao_erro(this);}
 
 GLoading.carregar({'ativar':false});
 
 
 
 gqa_status = false;
}
}
};
 requisicao.send(dados);
 requisicao = null;

 

 
}
function FormatarUriGQA(post, prefixo){
 var retorno = [], post_chave, post_valor;
 for(var p in post){
 if (!post.hasOwnProperty(p)){continue;}
 if (~p.indexOf('[')){post_chave = prefixo ? prefixo + "[" + p.substring(0, p.indexOf('[')) + "]" + p.substring(p.indexOf('[')) :p;}
 else{post_chave = prefixo ? prefixo + "[" + p + "]" :p;}
 post_valor = post[p];
 retorno.push(typeof post_valor == "object" ? FormatarUriGQA(post_valor, post_chave) :encodeURIComponent(post_chave) + "=" + encodeURIComponent(post_valor));
}
 return retorno.join("&");
}
$(function(){
 
 if(document.addEventListener){document.addEventListener("visibilitychange", ControlarFilaGQA);}
 
 ControlarFilaGQA();
});'use strict';

var go_elementos = [];

var GObserver = function(){
 return{
 iniciar :function (){
 
 window.addEventListener('resize', function(){GObserver.observar(true);}, false);
 window.addEventListener('scroll', function(){GObserver.observar(true);}, false);
 document.addEventListener('scroll', function(){GObserver.observar(true);}, true);
},
 instalar :function(configuracao){
 
 if (configuracao.hasOwnProperty('elemento') == false){configuracao.elemento = '';}
 if (configuracao.hasOwnProperty('antecipacao') == false){configuracao.antecipacao = 0;}
 if (configuracao.hasOwnProperty('executar') == false){configuracao.executar = '';}
 
 if (configuracao.elemento != ''){
 
 var elementos = document.querySelectorAll(configuracao.elemento);
 
 if (elementos.length){
 for (var i = 0;i < elementos.length;i++){
 if (elementos[i].id){
 
 var instalar ={
 'elemento' :elementos[i],
 'antecipacao' :configuracao.antecipacao,
 'executar' :configuracao.executar
};
 
 go_elementos.push(instalar);
}
}
 
 GObserver.observar(false);
}
}
},
 observar :function(antecipacao){
 
 if (go_elementos.length){
 
 var janela_top = window.scrollY || window.pageYOffset;
 var janela_bottom = janela_top+window.innerHeight;
 for(var i = 0;i < go_elementos.length;i++){
 
 var antecipar = (antecipacao == true ? go_elementos[i].antecipacao :0);
 var elemento = go_elementos[i].elemento;
 if (elemento !== null && elemento !== undefined && elemento.isConnected){
 var elemento_estilo = window.getComputedStyle(elemento);
 if (elemento_estilo.display !== 'none'){
 var elemento_top = elemento.getBoundingClientRect().top+janela_top;
 var elemento_bottom = elemento_top+elemento.clientHeight;
 
 if (elemento_bottom >= janela_top && (elemento_top-antecipar) <= janela_bottom){
 
 (function(index){go_elementos[index].executar(go_elementos[index].elemento);})(i);
 
 go_elementos.splice(i, 1);
 
 this.observar(antecipacao);break;
}
}
}
}
}
}
};
}();


GObserver.iniciar();

 elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262487332067419':{'desktop':118.368, 'mobile':214}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262758707065028':{'desktop':827.04, 'mobile':986.124}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262798148870074':{'desktop':653.495, 'mobile':357.595}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22627d4097478001':{'desktop':177.517, 'mobile':24.6208}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226280e466625141':{'desktop':166.4, 'mobile':554.719}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226283d481362223':{'desktop':43.5, 'mobile':0}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262875694459138':{'desktop':-27, 'mobile':274}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22628a9844937545':{'desktop':-12.5, 'mobile':1241.84}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22628a9844937545_d':{'desktop':-12.5, 'mobile':1241.84}, 'e_3594506_1_17806820186a230d22628a9844937545_m':{'desktop':-12.5, 'mobile':1241.84}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22628e9068174117':{'desktop':-27, 'mobile':294}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226291f803833217':{'desktop':-27, 'mobile':314}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262953096536401':{'desktop':-12.5, 'mobile':1328.12}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262953096536401_d':{'desktop':-12.5, 'mobile':1328.12}, 'e_3594506_1_17806820186a230d2262953096536401_m':{'desktop':-12.5, 'mobile':1328.12}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226298d968009526':{'desktop':-12.5, 'mobile':1152.92}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226298d968009526_d':{'desktop':-12.5, 'mobile':1152.92}, 'e_3594506_1_17806820186a230d226298d968009526_m':{'desktop':-12.5, 'mobile':1152.92}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22629c4812395550':{'desktop':50.8096, 'mobile':1168.73}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22629c4812395550_d':{'desktop':50.8096, 'mobile':1168.73}, 'e_3594506_1_17806820186a230d22629c4812395550_m':{'desktop':50.8096, 'mobile':1168.73}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262a0e582935935':{'desktop':55.0042, 'mobile':1257.64}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262a0e582935935_d':{'desktop':55.0042, 'mobile':1257.64}, 'e_3594506_1_17806820186a230d2262a0e582935935_m':{'desktop':55.0042, 'mobile':1257.64}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262a45295700543':{'desktop':50.8074, 'mobile':1332.76}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262a45295700543_d':{'desktop':50.8074, 'mobile':1332.76}, 'e_3594506_1_17806820186a230d2262a45295700543_m':{'desktop':50.8074, 'mobile':1332.76}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262a79927021688':{'desktop':210, 'mobile':1852.71}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262a79927021688_d':{'desktop':210, 'mobile':1852.71}, 'e_3594506_1_17806820186a230d2262a79927021688_m':{'desktop':210, 'mobile':1852.71}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262ab2468519547':{'desktop':493, 'mobile':2097.28}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262ab2468519547_d':{'desktop':493, 'mobile':2097.28}, 'e_3594506_1_17806820186a230d2262ab2468519547_m':{'desktop':493, 'mobile':2097.28}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262af6272506508':{'desktop':210, 'mobile':2247.45}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262af6272506508_d':{'desktop':210, 'mobile':2247.45}, 'e_3594506_1_17806820186a230d2262af6272506508_m':{'desktop':210, 'mobile':2247.45}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262b31592339787':{'desktop':492.969, 'mobile':2493.82}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262b31592339787_d':{'desktop':492.969, 'mobile':2493.82}, 'e_3594506_1_17806820186a230d2262b31592339787_m':{'desktop':492.969, 'mobile':2493.82}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262b6c629201563':{'desktop':210, 'mobile':1435.84}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262b6c629201563_d':{'desktop':210, 'mobile':1435.84}, 'e_3594506_1_17806820186a230d2262b6c629201563_m':{'desktop':210, 'mobile':1435.84}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262baa065575406':{'desktop':492.961, 'mobile':1722.15}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262baa065575406_d':{'desktop':492.961, 'mobile':1722.15}, 'e_3594506_1_17806820186a230d2262baa065575406_m':{'desktop':492.961, 'mobile':1722.15}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262be9179335260':{'desktop':235.316, 'mobile':1449.89}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262be9179335260_d':{'desktop':235.316, 'mobile':1449.89}, 'e_3594506_1_17806820186a230d2262be9179335260_m':{'desktop':235.316, 'mobile':1449.89}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262c25094122934':{'desktop':235.358, 'mobile':1852.28}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262c25094122934_d':{'desktop':235.358, 'mobile':1852.28}, 'e_3594506_1_17806820186a230d2262c25094122934_m':{'desktop':235.358, 'mobile':1852.28}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262c7c673526806':{'desktop':235.323, 'mobile':2248.28}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262c7c673526806_d':{'desktop':235.323, 'mobile':2248.28}, 'e_3594506_1_17806820186a230d2262c7c673526806_m':{'desktop':235.323, 'mobile':2248.28}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262cd7959741407':{'desktop':279.941, 'mobile':1492.77}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262cd7959741407_d':{'desktop':279.941, 'mobile':1492.77}, 'e_3594506_1_17806820186a230d2262cd7959741407_m':{'desktop':279.941, 'mobile':1492.77}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262d18944489900':{'desktop':279.941, 'mobile':1888.39}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262d18944489900_d':{'desktop':279.941, 'mobile':1888.39}, 'e_3594506_1_17806820186a230d2262d18944489900_m':{'desktop':279.941, 'mobile':1888.39}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262d59654617299':{'desktop':279.941, 'mobile':2279.78}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262d59654617299_d':{'desktop':279.941, 'mobile':2279.78}, 'e_3594506_1_17806820186a230d2262d59654617299_m':{'desktop':279.941, 'mobile':2279.78}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262d97147450852':{'desktop':307, 'mobile':140}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262ddd158298650':{'desktop':221, 'mobile':1080.96}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262e26786784734':{'desktop':701, 'mobile':2449.38}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262e6e139987003':{'desktop':176, 'mobile':2322.91}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262eb4156815011':{'desktop':810, 'mobile':1637.93}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262ef6830738001':{'desktop':942, 'mobile':703.984}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262f3f982334673':{'desktop':-34, 'mobile':2796.8}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262f3f982334673_d':{'desktop':-34, 'mobile':2796.8}, 'e_3594506_1_17806820186a230d2262f3f982334673_m':{'desktop':-34, 'mobile':2796.8}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262f87203550521':{'desktop':56.2043, 'mobile':22.2095}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2262fdd555795515':{'desktop':413.625, 'mobile':14.74}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2263028437388021':{'desktop':62.625, 'mobile':141}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2263075869652605':{'desktop':101.6, 'mobile':6.597}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22630c8743952391':{'desktop':305.625, 'mobile':1431.59}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2263116239862263':{'desktop':62.625, 'mobile':781.797}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2263170513330923':{'desktop':382.625, 'mobile':461.406}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22631c1491544616':{'desktop':382.625, 'mobile':1102.2}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2263210518100096':{'desktop':484.625, 'mobile':1508.98}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226327c636684638':{'desktop':372.5, 'mobile':2534.8}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22632db301574527':{'desktop':129.512, 'mobile':137}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226332b043197538':{'desktop':383.528, 'mobile':394.357}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2263382415549285':{'desktop':130.981, 'mobile':546.422}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22633d8139266395':{'desktop':362.512, 'mobile':768.552}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226342e338686087':{'desktop':130.981, 'mobile':955.678}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226348b048903928':{'desktop':383.512, 'mobile':1204.75}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22634e9011269067':{'desktop':129.512, 'mobile':137}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2263542291650495':{'desktop':130.981, 'mobile':546.422}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226359f325690225':{'desktop':130.981, 'mobile':955.678}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22635fb533658763':{'desktop':59.1, 'mobile':20.609}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2263657672685391':{'desktop':563.496, 'mobile':2182.52}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22636af708171527':{'desktop':824.512, 'mobile':2420.3}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2263711583074996':{'desktop':564.965, 'mobile':1773.51}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226376f195384050':{'desktop':824.496, 'mobile':2025.52}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22637ce256618529':{'desktop':564.965, 'mobile':1364.89}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226382c924204075':{'desktop':838.496, 'mobile':1622.04}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2263899822777102':{'desktop':563.496, 'mobile':2183.35}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2263900686643247':{'desktop':564.965, 'mobile':1773.51}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2263962781402999':{'desktop':564.965, 'mobile':1364.89}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22639cf704816511':{'desktop':207.698, 'mobile':155.421}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2263a3a676946415':{'desktop':215.343, 'mobile':166.869}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2263aba314379790':{'desktop':71.9786, 'mobile':34.508}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2263b27043034144':{'desktop':278.183, 'mobile':555.147}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2263b98583836692':{'desktop':285.828, 'mobile':285.796}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2263c3d794562598':{'desktop':360.04, 'mobile':224.682}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2263cb9272462041':{'desktop':356.102, 'mobile':228.829}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2263d3f575269826':{'desktop':415.915, 'mobile':459.986}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2263dab424013913':{'desktop':435.175, 'mobile':386.881}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2263e34086669039':{'desktop':498.996, 'mobile':274.351}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2263ea7878356808':{'desktop':518.255, 'mobile':559.742}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2263f2f387710547':{'desktop':584.701, 'mobile':361.706}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2263fa7705794214':{'desktop':603.948, 'mobile':635.508}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226403d656309724':{'desktop':670.406, 'mobile':617.747}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22640bb643896291':{'desktop':689.63, 'mobile':483.968}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2264149508535118':{'desktop':772.705, 'mobile':752.078}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22641f2416106070':{'desktop':33.561, 'mobile':11.3747}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2264270682492412':{'desktop':163.852, 'mobile':121.202}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22642eb573704739':{'desktop':445.295, 'mobile':385}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2264380795368071':{'desktop':267.816, 'mobile':247.833}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22643ff903407562':{'desktop':445.293, 'mobile':559.556}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226448e489460686':{'desktop':445.293, 'mobile':738.303}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2264515130241493':{'desktop':445.293, 'mobile':951.45}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2264630977330676':{'desktop':393.5, 'mobile':1182}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2264696502067650':{'desktop':374, 'mobile':215.203}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226472d550922589':{'desktop':374, 'mobile':395.203}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22647c0500975990':{'desktop':374, 'mobile':305.203}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2264854220904086':{'desktop':374, 'mobile':660.203}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22648e3922762282':{'desktop':700.081, 'mobile':1159.4}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2264990094547304':{'desktop':90.844, 'mobile':779.15}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2264a13847438897':{'desktop':90.778, 'mobile':22}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2264a9f036263412':{'desktop':351.878, 'mobile':170.5}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2264b2a076417364':{'desktop':105.978, 'mobile':808.327}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2264bcb418883591':{'desktop':216.784, 'mobile':798.8}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2264c7f833766352':{'desktop':377.444, 'mobile':226}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2264d0d633602433':{'desktop':392.578, 'mobile':551.474}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2264d9c259349519':{'desktop':511.084, 'mobile':782}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2264e2d644102578':{'desktop':664.676, 'mobile':499.502}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2264ebc222563995':{'desktop':687.81, 'mobile':277.996}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2264f4f885812170':{'desktop':777.379, 'mobile':1619.3}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2264fe6916584774':{'desktop':402.312, 'mobile':1058.8}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2265096407469489':{'desktop':173, 'mobile':106}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2265130302437307':{'desktop':172.969, 'mobile':296.05}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22651c1871313099':{'desktop':174.469, 'mobile':464.094}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2265250727088777':{'desktop':70.3361, 'mobile':19.01}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22652f1137487770':{'desktop':448.962, 'mobile':0}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226538d646730025':{'desktop':451.179, 'mobile':0}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2265429824402501':{'desktop':425.208, 'mobile':0}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22654f1873486995':{'desktop':449.162, 'mobile':212}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226558d488686546':{'desktop':486.207, 'mobile':322}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226562f002007486':{'desktop':491.313, 'mobile':343}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22656d1332757637':{'desktop':418.508, 'mobile':2313.5}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22657a3858621107':{'desktop':418.662, 'mobile':2313.5}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22658a1031661969':{'desktop':491.019, 'mobile':1212.7}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226594d956411205':{'desktop':629.339, 'mobile':675.741}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2265a2a252943953':{'desktop':718.912, 'mobile':811.078}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2265b1e210698384':{'desktop':40.2957, 'mobile':34}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2265be5845027860':{'desktop':137.809, 'mobile':80}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2265cc1850703698':{'desktop':212.934, 'mobile':175.406}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2265d7f390456650':{'desktop':109.971, 'mobile':22}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2265e46886890357':{'desktop':464, 'mobile':564.238}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2265f3b675745399':{'desktop':469.49, 'mobile':918.898}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226601e997544074':{'desktop':469.51, 'mobile':748.238}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22660ef246564880':{'desktop':546.56, 'mobile':626.188}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22661cd150134272':{'desktop':546.56, 'mobile':805.988}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226627d370298675':{'desktop':546.541, 'mobile':985.778}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2266323523822954':{'desktop':70.359, 'mobile':31.7656}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22663e2191842783':{'desktop':325.961, 'mobile':303.766}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22664a8658262330':{'desktop':47.003, 'mobile':530.775}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2266596485760947':{'desktop':324.031, 'mobile':1020.57}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2266661834130300':{'desktop':392.26, 'mobile':1077.95}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2266719272240487':{'desktop':438.055, 'mobile':1125.08}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226680b033915773':{'desktop':134.996, 'mobile':127.802}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22668c7624899175':{'desktop':142.131, 'mobile':1395.33}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22669b6990487019':{'desktop':559.036, 'mobile':1210.28}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2266a95530403046':{'desktop':187.158, 'mobile':861.352}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2266b90715570641':{'desktop':189.422, 'mobile':601.495}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2266c36964302008':{'desktop':266.938, 'mobile':182.412}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2266cdb895477711':{'desktop':212.513, 'mobile':207.803}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2266d94230941945':{'desktop':219.668, 'mobile':899.463}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2266eed072409766':{'desktop':347.535, 'mobile':393.588}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2267026501231809':{'desktop':292.669, 'mobile':415.066}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2267142071784856':{'desktop':298.524, 'mobile':919.463}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2267293386614952':{'desktop':424.625, 'mobile':265.022}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22673a8956569897':{'desktop':384.848, 'mobile':622.331}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2267505892351388':{'desktop':381.397, 'mobile':939.463}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22676fb723528730':{'desktop':505.617, 'mobile':658.807}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22677e5017517228':{'desktop':440.506, 'mobile':498.803}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22678b8923393596':{'desktop':458.306, 'mobile':959.463}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22679bb869485289':{'desktop':590.32, 'mobile':472.307}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2267a90548854477':{'desktop':525.245, 'mobile':289.447}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2267b9f783240376':{'desktop':543.009, 'mobile':1806.33}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2267c9e907098345':{'desktop':613.284, 'mobile':679.596}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2267d73163602220':{'desktop':631.056, 'mobile':999.463}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2267e7b283583048':{'desktop':164.8, 'mobile':849.114}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2267f63108239272':{'desktop':36.8581, 'mobile':22.439}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2268048380560896':{'desktop':37.2061, 'mobile':22.4748}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2268127311656272':{'desktop':103.5, 'mobile':47.739}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2268227931378620':{'desktop':128.9, 'mobile':100.659}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2268304218090788':{'desktop':129.1, 'mobile':480.284}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22683db059863535':{'desktop':135.163, 'mobile':114.364}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22684c6306225847':{'desktop':137.967, 'mobile':490.702}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22685b4175747759':{'desktop':219.602, 'mobile':182.406}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2268699315325447':{'desktop':227.98, 'mobile':182.353}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22687d1595441160':{'desktop':311.691, 'mobile':243.795}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22688c5824188210':{'desktop':297.659, 'mobile':225.544}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22689a5789413525':{'desktop':417.652, 'mobile':328.606}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2268ac2973448134':{'desktop':403.62, 'mobile':310.367}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2268baf354547126':{'desktop':503, 'mobile':690.429}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2268c6a451672792':{'desktop':519.834, 'mobile':415.681}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2268d53926822473':{'desktop':511.9, 'mobile':403.607}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2268e3a265295747':{'desktop':228.02, 'mobile':1000.67}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2268f6c162532214':{'desktop':322.92, 'mobile':1048.67}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22690d9651978163':{'desktop':428.82, 'mobile':1136.67}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2269302399825658':{'desktop':236.22, 'mobile':1020.67}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22694f0200817698':{'desktop':227.802, 'mobile':654.389}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22696dd386590984':{'desktop':224.981, 'mobile':645.948}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2269871416097173':{'desktop':319.893, 'mobile':581.818}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2269a26106259434':{'desktop':305.859, 'mobile':563.598}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2269bb0354762167':{'desktop':331.12, 'mobile':1040.67}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2269d90525877575':{'desktop':386.197, 'mobile':374.744}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2269f00958111553':{'desktop':400.34, 'mobile':721.973}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226a082374199762':{'desktop':408.239, 'mobile':731.653}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226a247003383032':{'desktop':594.219, 'mobile':1294.67}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226a447565003718':{'desktop':605.301, 'mobile':787.635}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226a5fd288732873':{'desktop':743.966, 'mobile':926.453}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226a79e041756809':{'desktop':736.109, 'mobile':953.67}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226a9b7757447861':{'desktop':60, 'mobile':47.4797}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226ab68647563908':{'desktop':60, 'mobile':338.398}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226ad03366713902':{'desktop':89.801, 'mobile':58.293}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226aea5649976735':{'desktop':89.8026, 'mobile':356.565}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226b04d582825179':{'desktop':166.308, 'mobile':115.731}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226b212957091968':{'desktop':168.808, 'mobile':537}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226b441348282572':{'desktop':204.706, 'mobile':616}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226b691295497676':{'desktop':240.608, 'mobile':520}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226b8ab403251802':{'desktop':279.308, 'mobile':576}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226bad5032517116':{'desktop':389.808, 'mobile':95}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226bad5032517116_d':{'desktop':389.808, 'mobile':95}, 'e_3594506_1_17806820186a230d226bad5032517116_m':{'desktop':389.808, 'mobile':95}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226bcbf429714662':{'desktop':325.906, 'mobile':108}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226bcbf429714662_d':{'desktop':325.906, 'mobile':108}, 'e_3594506_1_17806820186a230d226bcbf429714662_m':{'desktop':325.906, 'mobile':108}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226be28615783425':{'desktop':202.317, 'mobile':149.89}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226bf77013454183':{'desktop':238.327, 'mobile':251.267}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226c0a9717608456':{'desktop':276.808, 'mobile':184.925}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226c1e0399905947':{'desktop':317.998, 'mobile':219.083}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226c30a635858708':{'desktop':387.308, 'mobile':285.875}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226c440382597646':{'desktop':171.808, 'mobile':520}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226c5a6931693512':{'desktop':168.708, 'mobile':398.68}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226c6bc268239374':{'desktop':205.317, 'mobile':433.509}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226c84d407413545':{'desktop':241.327, 'mobile':517.475}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226c9ab215763429':{'desktop':291.204, 'mobile':468.336}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226cb32004477305':{'desktop':343.163, 'mobile':552.617}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226ccf8468542509':{'desktop':390.308, 'mobile':606.121}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226cea7872537798':{'desktop':207.808, 'mobile':94}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226cea7872537798_d':{'desktop':207.808, 'mobile':94}, 'e_3594506_1_17806820186a230d226cea7872537798_m':{'desktop':207.808, 'mobile':94}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226d111032005532':{'desktop':247.408, 'mobile':129}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226d111032005532_d':{'desktop':247.408, 'mobile':129}, 'e_3594506_1_17806820186a230d226d111032005532_m':{'desktop':247.408, 'mobile':129}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226d357432630300':{'desktop':297.308, 'mobile':245}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226d357432630300_d':{'desktop':297.308, 'mobile':245}, 'e_3594506_1_17806820186a230d226d357432630300_m':{'desktop':297.308, 'mobile':245}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226d4ff927421958':{'desktop':347.5, 'mobile':227.188}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226d4ff927421958_d':{'desktop':347.5, 'mobile':227.188}, 'e_3594506_1_17806820186a230d226d4ff927421958_m':{'desktop':347.5, 'mobile':227.188}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226d684170993472':{'desktop':392.8, 'mobile':147.188}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226d684170993472_d':{'desktop':392.8, 'mobile':147.188}, 'e_3594506_1_17806820186a230d226d684170993472_m':{'desktop':392.8, 'mobile':147.188}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226d7e7060436853':{'desktop':71.0015, 'mobile':24.806}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226da3a671631836':{'desktop':217.4, 'mobile':417.293}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226dc52356609592':{'desktop':117.9, 'mobile':155.421}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226de7e790604121':{'desktop':367.4, 'mobile':507.576}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226e048292809824':{'desktop':485.406, 'mobile':614.715}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226e314926812044':{'desktop':25.259, 'mobile':96.163}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226e314926812044_d':{'desktop':25.259, 'mobile':96.163}, 'e_3594506_1_17806820186a230d226e314926812044_m':{'desktop':25.259, 'mobile':96.163}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226e512792013045':{'desktop':113.359, 'mobile':73.446}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226e725003912062':{'desktop':48.7971, 'mobile':27.695}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226e8d6012717168':{'desktop':111.454, 'mobile':106.17}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226ea95676987079':{'desktop':161.976, 'mobile':181.775}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226ec00539847255':{'desktop':304.137, 'mobile':313}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226ed69015288970':{'desktop':161.852, 'mobile':426.882}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226eec7231693448':{'desktop':310.112, 'mobile':580.845}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226f028415362939':{'desktop':155.842, 'mobile':700.687}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226f199866267431':{'desktop':310.108, 'mobile':853.108}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226f333006419502':{'desktop':44.1999, 'mobile':11.62}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226f4a1556404725':{'desktop':140.016, 'mobile':106.375}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226f925994667493':{'desktop':32.9688, 'mobile':32.0078}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226faab408168689':{'desktop':1002.15, 'mobile':1065.74}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226fc93140674974':{'desktop':84.5, 'mobile':56}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226fddf183128050':{'desktop':129, 'mobile':136}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d226ff54207457192':{'desktop':167.588, 'mobile':154.5}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22700d2418317935':{'desktop':116.964, 'mobile':70.075}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2270210849713932':{'desktop':189.029, 'mobile':130.352}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2270378650729186':{'desktop':249.05, 'mobile':177.043}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2270528417192956':{'desktop':38.5, 'mobile':114.038}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d227067c785741763':{'desktop':12.5, 'mobile':14}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2270827893694382':{'desktop':487, 'mobile':1761.33}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2270997834499335':{'desktop':107.359, 'mobile':96.163}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2270997834499335_d':{'desktop':107.359, 'mobile':96.163}, 'e_3594506_1_17806820186a230d2270997834499335_m':{'desktop':107.359, 'mobile':96.163}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2270ae9964869166':{'desktop':113.359, 'mobile':103.594}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2270d76332669085':{'desktop':48.7971, 'mobile':27.695}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2270ed1877003114':{'desktop':303.891, 'mobile':311.8}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22710e6569672370':{'desktop':386.4, 'mobile':713.603}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d227133c985902731':{'desktop':32.9, 'mobile':273.97}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2271585089455701':{'desktop':468.425, 'mobile':216.46}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d227171a017707525':{'desktop':893.253, 'mobile':1059.66}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d227186c300629717':{'desktop':68.5, 'mobile':-96.5}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d22719d2514141181':{'desktop':55.5876, 'mobile':714.0388}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2271bbe076665653':{'desktop':288.101, 'mobile':3179.8}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2271bbe076665653_d':{'desktop':288.101, 'mobile':3179.8}, 'e_3594506_1_17806820186a230d2271bbe076665653_m':{'desktop':288.101, 'mobile':3179.8}});elementos_posicao = Object.assign(elementos_posicao,{'e_3594506_1_17806820186a230d2271d8e496519643':{'desktop':569.656, 'mobile':1113.65}});blocos_posicao = Object.assign(blocos_posicao,{'b_3594506_1_17806820186a230d226245d':{'desktop':1016.99, 'mobile':2678.06}});blocos_posicao = Object.assign(blocos_posicao,{'b_3594506_1_17806820186a230d2262460':{'desktop':108, 'mobile':40}});blocos_posicao = Object.assign(blocos_posicao,{'b_3594506_1_17806820186a230d2262462':{'desktop':721, 'mobile':40}});blocos_posicao = Object.assign(blocos_posicao,{'b_3594506_1_17806820186a230d2262464':{'desktop':1327, 'mobile':3265.8}});blocos_posicao = Object.assign(blocos_posicao,{'b_3594506_1_17806820186a230d2262453':{'desktop':530.991, 'mobile':86.9972}});blocos_posicao = Object.assign(blocos_posicao,{'b_3594506_1_17806820186a230d2262467':{'desktop':922, 'mobile':1601}});blocos_posicao = Object.assign(blocos_posicao,{'b_3594506_1_17806820186a230d2262469':{'desktop':999.97, 'mobile':2640.2}});blocos_posicao = Object.assign(blocos_posicao,{'b_3594506_1_17806820186a230d226246b':{'desktop':923, 'mobile':859.547}});blocos_posicao = Object.assign(blocos_posicao,{'b_3594506_1_17806820186a230d226246d':{'desktop':810.266, 'mobile':1269.2}});blocos_posicao = Object.assign(blocos_posicao,{'b_3594506_1_17806820186a230d2262470':{'desktop':910, 'mobile':1087.15}});blocos_posicao = Object.assign(blocos_posicao,{'b_3594506_1_17806820186a230d2262472':{'desktop':849.969, 'mobile':909.5}});blocos_posicao = Object.assign(blocos_posicao,{'b_3594506_1_17806820186a230d2262473':{'desktop':820.891, 'mobile':1029.8}});blocos_posicao = Object.assign(blocos_posicao,{'b_3594506_1_17806820186a230d2262475':{'desktop':669, 'mobile':1145.97}});blocos_posicao = Object.assign(blocos_posicao,{'b_3594506_1_17806820186a230d2262477':{'desktop':541, 'mobile':929.773}});blocos_posicao = Object.assign(blocos_posicao,{'b_3594506_1_17806820186a230d2262478':{'desktop':734, 'mobile':1338.33}});blocos_posicao = Object.assign(blocos_posicao,{'b_3594506_1_17806820186a230d2262479':{'desktop':896, 'mobile':1049.73}});blocos_posicao = Object.assign(blocos_posicao,{'b_3594506_1_17806820186a230d226247a':{'desktop':550, 'mobile':685}});blocos_posicao = Object.assign(blocos_posicao,{'b_3594506_1_17806820186a230d226247d':{'desktop':580, 'mobile':719.727}});blocos_posicao = Object.assign(blocos_posicao,{'b_3594506_1_17806820186a230d226247e':{'desktop':806.422, 'mobile':750.445}});blocos_posicao = Object.assign(blocos_posicao,{'b_3594506_1_17806820186a230d2262484':{'desktop':785.422, 'mobile':770.438}});blocos_posicao = Object.assign(blocos_posicao,{'b_3594506_1_17806820186a230d2262480':{'desktop':474, 'mobile':980.18}});blocos_posicao = Object.assign(blocos_posicao,{'b_3594506_1_17806820186a230d2262481':{'desktop':1120, 'mobile':1160.36}});blocos_posicao = Object.assign(blocos_posicao,{'b_3594506_1_17806820186a230d2262482':{'desktop':450, 'mobile':292}});blocos_posicao = Object.assign(blocos_posicao,{'b_3594506_1_17806820186a230d2262483':{'desktop':125, 'mobile':210.031}});function InserirScriptsInline(){if(!window.getCrawler()){var _fb = gpages_cfg.fb||{}, _ga = gpages_cfg.ga||{}, _gtm = gpages_cfg.gtm||{};
if(_fb.enabled && _fb.pixel){
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod? n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window, document,'script','https://connect.facebook.net/en_US/fbevents.js');
let advancedMatching ={'ct':(u?.city || '').toLowerCase(), 'st':(u?.state || '').toLowerCase(), 'country':(u?.country || '').toLowerCase(), 'client_ip_address':u?.ip || '', 'client_user_agent':u?.agent || '', 'fbp':typeof c != 'undefined' ? c :'', 'fbc':typeof fbclid != 'undefined' ? fbclid :''};
if(advancedMatching.fbc == ''){delete advancedMatching.fbc;}
if(advancedMatching.fbp == ''){delete advancedMatching.fbp;}
if(typeof gpages_conversion.em != 'undefined' && gpages_conversion.em != ''){advancedMatching.em = gpages_conversion.em;}
if(typeof gpages_conversion.ph != 'undefined' && gpages_conversion.ph != ''){advancedMatching.ph = gpages_conversion.ph;}
fbq('init',_fb.pixel,advancedMatching);
if(_fb.event_access == 'CustomEvent'){
fbq('trackCustom',_fb.event_access_custom,{},{eventID:eid});
}else if(_fb.event_access == 'Purchase'){
var _cur = (_fb.event_currency==null||_fb.event_currency==='') ? 0 :_fb.event_currency;
fbq('track','Purchase',{currency:''+_cur, value:(Number(_fb.event_value)||0)},{eventID:eid});
}else{
fbq('track',_fb.event_access,{},{eventID:eid});
}
}
if(_gtm.enabled && _gtm.id){
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);if(typeof window.gtag === 'undefined'){window.gtag = function(){window.dataLayer.push(arguments);}}})(window,document,'script','dataLayer',_gtm.id);
}
if(_ga.enabled && _ga.id){
var scripts = document.createElement('script');
scripts.type = 'text/javascript';
scripts.src = 'https://www.googletagmanager.com/gtag/js?id='+_ga.id;
scripts.defer = true;
document.body.appendChild(scripts);
var scripts2 = document.createElement('script');
scripts2.type = 'text/javascript';
scripts2.innerHTML = "window.dataLayer = window.dataLayer || [];window.gtag = function(){dataLayer.push(arguments);};gtag('js', new Date());gtag('config', '"+_ga.id+"');";
document.body.appendChild(scripts2);
}
}if(Array.isArray(gpages_scripts_ativos.funcionamento)){
gpages_scripts_ativos.funcionamento.forEach(function(fn){
var conteudo=fn.toString();conteudo=conteudo.substr(11,conteudo.length);conteudo=conteudo.substr(0,(conteudo.length-1));
var gp_inline=document.createElement('script');gp_inline.text=conteudo;document.body.appendChild(gp_inline);
});
}
}