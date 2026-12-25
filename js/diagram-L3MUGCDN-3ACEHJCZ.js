import{a as z}from"./chunk-GP5IPHEE.js";import{a as G}from"./chunk-HXV27DMN.js";import{a as B}from"./chunk-5FD6FLN7.js";import"./chunk-IEGCKOUX.js";import"./chunk-NKQ3BN6T.js";import"./chunk-5EVAD67C.js";import"./chunk-76P3XP4M.js";import"./chunk-PWVUGENJ.js";import"./chunk-A3QMKH2G.js";import"./chunk-VLB3DX74.js";import"./chunk-XFSTKUYQ.js";import"./chunk-WNRK7NHD.js";import"./chunk-RKIJTV2F.js";import"./chunk-PF75QHFZ.js";import"./chunk-DMPS2HQO.js";import"./chunk-SGNC22RX.js";import"./chunk-BQCYSKKG.js";import"./chunk-AR6USADF.js";import"./chunk-GDYSXKF5.js";import{p as y}from"./chunk-5AVN5524.js";import"./chunk-NLOAXPQN.js";import{B as b,O,T as R,U as I,V as _,W as E,X as F,Y as D,Z as P,o as S,q as k}from"./chunk-HPA3NWBT.js";import{b as C}from"./chunk-ZDAZKBEA.js";import"./chunk-I3VMDRIR.js";import{a as i}from"./chunk-5EXRSEV4.js";import{f as A,h as M,j as L,l as T}from"./chunk-4LRQZSE7.js";A();M();L();T();var x={showLegend:!0,ticks:5,max:null,min:0,graticule:"circle"},w=32,W={axes:[],curves:[],options:x},g=structuredClone(W),Y=k.radar,Z=i(()=>y({...Y,...b().radar}),"getConfig"),V=i(()=>g.axes,"getAxes"),q=i(()=>g.curves,"getCurves"),J=i(()=>g.options,"getOptions"),Q=i(a=>{g.axes=a.map(t=>({name:t.name,label:t.label??t.name}))},"setAxes"),tt=i(a=>{g.curves=a.map(t=>({name:t.name,label:t.label??t.name,entries:et(t.entries)}))},"setCurves"),et=i(a=>{if(a[0].axis==null)return a.map(e=>e.value);let t=V();if(t.length===0)throw new Error("Axes must be populated before curves for reference entries");return t.map(e=>{let r=a.find(n=>n.axis?.$refText===e.name);if(r===void 0)throw new Error("Missing entry for axis "+e.label);return r.value})},"computeCurveEntries"),at=i(a=>{let t=a.reduce((e,r)=>(e[r.name]=r,e),{});g.options={showLegend:t.showLegend?.value??x.showLegend,ticks:t.ticks?.value??x.ticks,max:t.max?.value??x.max,min:t.min?.value??x.min,graticule:t.graticule?.value??x.graticule},g.options.ticks>w&&(C.warn(`Radar diagram ticks (${g.options.ticks}) exceeds maximum allowed (${w}). Using ${w} instead.`),g.options.ticks=w)},"setOptions"),rt=i(()=>{R(),g=structuredClone(W)},"clear"),$={getAxes:V,getCurves:q,getOptions:J,setAxes:Q,setCurves:tt,setOptions:at,getConfig:Z,clear:rt,setAccTitle:I,getAccTitle:_,setDiagramTitle:D,getDiagramTitle:P,getAccDescription:F,setAccDescription:E},nt=i(a=>{G(a,$);let{axes:t,curves:e,options:r}=a;$.setAxes(t),$.setCurves(e),$.setOptions(r)},"populate"),st={parse:i(async a=>{let t=await B("radar",a);C.debug(t),nt(t)},"parse")},ot=i((a,t,e,r)=>{let n=r.db,l=n.getAxes(),c=n.getCurves(),s=n.getOptions(),o=n.getConfig(),d=n.getDiagramTitle(),p=z(t),u=it(p,o),m=s.max??Math.max(...c.map(f=>Math.max(...f.entries))),h=s.min,v=Math.min(o.width,o.height)/2;lt(u,l,v,s.ticks,s.graticule),ct(u,l,v,o),H(u,l,c,h,m,s.graticule,o),X(u,c,s.showLegend,o),u.append("text").attr("class","radarTitle").text(d).attr("x",0).attr("y",-o.height/2-o.marginTop)},"draw"),it=i((a,t)=>{let e=t.width+t.marginLeft+t.marginRight,r=t.height+t.marginTop+t.marginBottom,n={x:t.marginLeft+t.width/2,y:t.marginTop+t.height/2};return O(a,r,e,t.useMaxWidth??!0),a.attr("viewBox",`0 0 ${e} ${r}`).attr("overflow","visible"),a.append("g").attr("transform",`translate(${n.x}, ${n.y})`)},"drawFrame"),lt=i((a,t,e,r,n)=>{if(n==="circle")for(let l=0;l<r;l++){let c=e*(l+1)/r;a.append("circle").attr("r",c).attr("class","radarGraticule")}else if(n==="polygon"){let l=t.length;for(let c=0;c<r;c++){let s=e*(c+1)/r,o=t.map((d,p)=>{let u=2*p*Math.PI/l-Math.PI/2,m=s*Math.cos(u),h=s*Math.sin(u);return`${m},${h}`}).join(" ");a.append("polygon").attr("points",o).attr("class","radarGraticule")}}},"drawGraticule"),ct=i((a,t,e,r)=>{let n=t.length;for(let l=0;l<n;l++){let c=t[l].label,s=2*l*Math.PI/n-Math.PI/2,o=Math.cos(s),d=Math.sin(s);a.append("line").attr("x1",0).attr("y1",0).attr("x2",e*r.axisScaleFactor*o).attr("y2",e*r.axisScaleFactor*d).attr("class","radarAxisLine");let p=o>.01?"start":o<-.01?"end":"middle",u=d>.01?"hanging":d<-.01?"auto":"central",m=4;a.append("text").text(c).attr("x",e*r.axisLabelFactor*o+m*o).attr("y",e*r.axisLabelFactor*d+m*d).attr("text-anchor",p).attr("dominant-baseline",u).attr("class","radarAxisLabel")}},"drawAxes");function H(a,t,e,r,n,l,c){let s=t.length,o=Math.min(c.width,c.height)/2;e.forEach((d,p)=>{if(d.entries.length!==s)return;let u=d.entries.map((m,h)=>{let v=2*Math.PI*h/s-Math.PI/2,f=j(m,r,n,o),K=f*Math.cos(v),N=f*Math.sin(v);return{x:K,y:N}});l==="circle"?a.append("path").attr("d",U(u,c.curveTension)).attr("class",`radarCurve-${p}`):l==="polygon"&&a.append("polygon").attr("points",u.map(m=>`${m.x},${m.y}`).join(" ")).attr("class",`radarCurve-${p}`)})}i(H,"drawCurves");function j(a,t,e,r){let n=Math.min(Math.max(a,t),e);return r*(n-t)/(e-t)}i(j,"relativeRadius");function U(a,t){let e=a.length,r=`M${a[0].x},${a[0].y}`;for(let n=0;n<e;n++){let l=a[(n-1+e)%e],c=a[n],s=a[(n+1)%e],o=a[(n+2)%e],d={x:c.x+(s.x-l.x)*t,y:c.y+(s.y-l.y)*t},p={x:s.x-(o.x-c.x)*t,y:s.y-(o.y-c.y)*t};r+=` C${d.x},${d.y} ${p.x},${p.y} ${s.x},${s.y}`}return`${r} Z`}i(U,"closedRoundCurve");function X(a,t,e,r){if(!e)return;let n=(r.width/2+r.marginRight)*3/4,l=-(r.height/2+r.marginTop)*3/4,c=20;t.forEach((s,o)=>{let d=a.append("g").attr("transform",`translate(${n}, ${l+o*c})`);d.append("rect").attr("width",12).attr("height",12).attr("class",`radarLegendBox-${o}`),d.append("text").attr("x",16).attr("y",0).attr("class","radarLegendText").text(s.label)})}i(X,"drawLegend");var dt={draw:ot},ut=i((a,t)=>{let e="";for(let r=0;r<a.THEME_COLOR_LIMIT;r++){let n=a[`cScale${r}`];e+=`
		.radarCurve-${r} {
			color: ${n};
			fill: ${n};
			fill-opacity: ${t.curveOpacity};
			stroke: ${n};
			stroke-width: ${t.curveStrokeWidth};
		}
		.radarLegendBox-${r} {
			fill: ${n};
			fill-opacity: ${t.curveOpacity};
			stroke: ${n};
		}
		`}return e},"genIndexStyles"),pt=i(a=>{let t=S(),e=b(),r=y(t,e.themeVariables),n=y(r.radar,a);return{themeVariables:r,radarOptions:n}},"buildRadarStyleOptions"),mt=i(({radar:a}={})=>{let{themeVariables:t,radarOptions:e}=pt(a);return`
	.radarTitle {
		font-size: ${t.fontSize};
		color: ${t.titleColor};
		dominant-baseline: hanging;
		text-anchor: middle;
	}
	.radarAxisLine {
		stroke: ${e.axisColor};
		stroke-width: ${e.axisStrokeWidth};
	}
	.radarAxisLabel {
		font-size: ${e.axisLabelFontSize}px;
		color: ${e.axisColor};
	}
	.radarGraticule {
		fill: ${e.graticuleColor};
		fill-opacity: ${e.graticuleOpacity};
		stroke: ${e.graticuleColor};
		stroke-width: ${e.graticuleStrokeWidth};
	}
	.radarLegendText {
		text-anchor: start;
		font-size: ${e.legendFontSize}px;
		dominant-baseline: hanging;
	}
	${ut(t,e)}
	`},"styles"),Mt={parser:st,db:$,renderer:dt,styles:mt};export{Mt as diagram};
