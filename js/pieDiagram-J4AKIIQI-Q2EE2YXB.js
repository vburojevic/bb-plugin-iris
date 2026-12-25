import{a as st}from"./chunk-GP5IPHEE.js";import{w as it}from"./chunk-HJSLVVLH.js";import{a as ct}from"./chunk-HXV27DMN.js";import{a as dt}from"./chunk-5FD6FLN7.js";import"./chunk-IEGCKOUX.js";import"./chunk-NKQ3BN6T.js";import"./chunk-5EVAD67C.js";import"./chunk-76P3XP4M.js";import"./chunk-PWVUGENJ.js";import"./chunk-A3QMKH2G.js";import"./chunk-VLB3DX74.js";import"./chunk-XFSTKUYQ.js";import"./chunk-WNRK7NHD.js";import"./chunk-RKIJTV2F.js";import"./chunk-PF75QHFZ.js";import"./chunk-DMPS2HQO.js";import"./chunk-SGNC22RX.js";import"./chunk-BQCYSKKG.js";import"./chunk-AR6USADF.js";import"./chunk-GDYSXKF5.js";import{o as nt,p as lt}from"./chunk-5AVN5524.js";import{b as R,e as ot}from"./chunk-NLOAXPQN.js";import{O as q,T as J,U as K,V as Q,W as Y,X as tt,Y as et,Z as at,_ as rt,q as j}from"./chunk-HPA3NWBT.js";import{b as T}from"./chunk-ZDAZKBEA.js";import"./chunk-I3VMDRIR.js";import{a as l}from"./chunk-5EXRSEV4.js";import{f as U,h as V,j as X,l as Z}from"./chunk-4LRQZSE7.js";U();V();X();Z();var gt=j.pie,L={sections:new Map,showData:!1,config:gt},b=L.sections,O=L.showData,$t=structuredClone(gt),Dt=l(()=>structuredClone($t),"getConfig"),yt=l(()=>{b=new Map,O=L.showData,J()},"clear"),Tt=l(({label:t,value:a})=>{if(a<0)throw new Error(`"${t}" has invalid value: ${a}. Negative values are not allowed in pie charts. All slice values must be >= 0.`);b.has(t)||(b.set(t,a),T.debug(`added new section: ${t}, with value: ${a}`))},"addSection"),bt=l(()=>b,"getSections"),At=l(t=>{O=t},"setShowData"),kt=l(()=>O,"getShowData"),pt={getConfig:Dt,clear:yt,setDiagramTitle:et,getDiagramTitle:at,setAccTitle:K,getAccTitle:Q,setAccDescription:Y,getAccDescription:tt,addSection:Tt,getSections:bt,setShowData:At,getShowData:kt},_t=l((t,a)=>{ct(t,a),a.setShowData(t.showData),t.sections.map(a.addSection)},"populateDb"),zt={parse:l(async t=>{let a=await dt("pie",t);T.debug(a),_t(a,pt)},"parse")},Et=l(t=>`
  .pieCircle{
    stroke: ${t.pieStrokeColor};
    stroke-width : ${t.pieStrokeWidth};
    opacity : ${t.pieOpacity};
  }
  .pieCircle.highlighted{
    scale: 1.05;
    opacity: 1;
  }
  .pieCircle.highlightedOnHover:hover{
    transition-duration: 250ms;
    scale: 1.05;
    opacity: 1;
  }
  .pieOuterCircle{
    stroke: ${t.pieOuterStrokeColor};
    stroke-width: ${t.pieOuterStrokeWidth};
    fill: none;
  }
  .pieTitleText {
    text-anchor: middle;
    font-size: ${t.pieTitleTextSize};
    fill: ${t.pieTitleTextColor};
    font-family: ${t.fontFamily};
  }
  .slice {
    font-family: ${t.fontFamily};
    fill: ${t.pieSectionTextColor};
    font-size:${t.pieSectionTextSize};
    // fill: white;
  }
  .legend text {
    fill: ${t.pieLegendTextColor};
    font-family: ${t.fontFamily};
    font-size: ${t.pieLegendTextSize};
  }
`,"getStyles"),Rt=Et,Lt=l(t=>{let a=[...t.values()].reduce((n,m)=>n+m,0),W=[...t.entries()].map(([n,m])=>({label:n,value:m})).filter(n=>n.value/a*100>=1);return ot().value(n=>n.value).sort(null)(W)},"createPieArcs"),Ot=l((t,a,W,F)=>{T.debug(`rendering pie chart
`+t);let n=F.db,m=rt(),h=lt(n.getConfig(),m.pie),H=40,i=18,c=4,S=450,x=S,A=st(a),$=A.append("g");$.attr("transform","translate("+x/2+","+S/2+")");let{themeVariables:o}=m,[M]=nt(o.pieOuterStrokeWidth);M??=2;let ht=h.legendPosition,P=h.textPosition,ft=h.donutHole>0&&h.donutHole<=.9?h.donutHole:0,f=Math.min(x,S)/2-H,ut=R().innerRadius(ft*f).outerRadius(f),mt=R().innerRadius(f*P).outerRadius(f*P),w=$.append("g");w.append("circle").attr("cx",0).attr("cy",0).attr("r",f+M/2).attr("class","pieOuterCircle");let D=n.getSections(),vt=Lt(D),St=[o.pie1,o.pie2,o.pie3,o.pie4,o.pie5,o.pie6,o.pie7,o.pie8,o.pie9,o.pie10,o.pie11,o.pie12],k=0;D.forEach(e=>{k+=e});let G=vt.filter(e=>(e.data.value/k*100).toFixed(0)!=="0"),_=it(St).domain([...D.keys()]);w.selectAll("mySlices").data(G).enter().append("path").attr("d",ut).attr("fill",e=>_(e.data.label)).attr("class",e=>{let r="pieCircle";return h.highlightSlice==="hover"?r+=" highlightedOnHover":h.highlightSlice===e.data.label&&(r+=" highlighted"),r}),w.selectAll("mySlices").data(G).enter().append("text").text(e=>(e.data.value/k*100).toFixed(0)+"%").attr("transform",e=>"translate("+mt.centroid(e)+")").style("text-anchor","middle").attr("class","slice");let xt=$.append("text").text(n.getDiagramTitle()).attr("x",0).attr("y",-(S-50)/2).attr("class","pieTitleText"),C=[...D.entries()].map(([e,r])=>({label:e,value:r})),u=$.selectAll(".legend").data(C).enter().append("g").attr("class","legend");u.append("rect").attr("width",i).attr("height",i).style("fill",e=>_(e.label)).style("stroke",e=>_(e.label)),u.append("text").attr("x",i+c).attr("y",i-c).text(e=>n.getShowData()?`${e.label} [${e.value}]`:e.label);let v=Math.max(...u.selectAll("text").nodes().map(e=>e?.getBoundingClientRect().width??0)),y=S,z=x+H,s=i+c,E=C.length*s;switch(ht){case"center":u.attr("transform",(e,r)=>{let d=s*C.length/2,g=-v/2-(i+c),p=r*s-d;return"translate("+g+","+p+")"});break;case"top":y+=E,u.attr("transform",(e,r)=>{let d=f,g=-v/2-(i+c),p=r*s-d;return`translate(${g}, ${p})`}),w.attr("transform",()=>`translate(0, ${E+s})`);break;case"bottom":y+=E,u.attr("transform",(e,r)=>{let d=-f-s,g=-v/2-(i+c),p=r*s-d;return"translate("+g+","+p+")"});break;case"left":z+=i+c+v,u.attr("transform",(e,r)=>{let d=s*C.length/2,g=-f-(i+c),p=r*s-d;return"translate("+g+","+p+")"}),w.attr("transform",()=>`translate(${v+i+c}, 0)`);break;default:z+=i+c+v,u.attr("transform",(e,r)=>{let d=s*C.length/2,g=12*i,p=r*s-d;return"translate("+g+","+p+")"});break}let B=xt.node()?.getBoundingClientRect().width??0,wt=x/2-B/2,Ct=x/2+B/2,N=Math.min(0,wt),I=Math.max(z,Ct)-N;A.attr("viewBox",`${N} 0 ${I} ${y}`),q(A,y,I,h.useMaxWidth)},"draw"),Wt={draw:Ot},qt={parser:zt,db:pt,renderer:Wt,styles:Rt};export{qt as diagram};
