(function(){
  const root=document.getElementById("peRoot");
  const driver=document.getElementById("peDriver");
  const cellsGrid=document.getElementById("peCellsGrid");
  const labelsWrap=document.getElementById("peLabels");
  if(!root||!driver||!cellsGrid||!labelsWrap)return;

  const cellsFrag=document.createDocumentFragment();
  for(let i=0;i<54;i++){
    const cell=document.createElement("div");
    cell.className="pe-cell";
    const a=document.createElement("div");a.className="pe-cell-line-a";
    const b=document.createElement("div");b.className="pe-cell-line-b";
    cell.appendChild(a);cell.appendChild(b);
    cellsFrag.appendChild(cell);
  }
  cellsGrid.appendChild(cellsFrag);

  const rows=[
    ["MOLDURA DE ALUMÍNIO","15%",.42,"140px"],
    ["VIDRO TEMPERADO","27%",.48,"124px"],
    ["ENCAPSULANTE - EVA","37%",.54,"112px"],
    ["CÉLULAS FOTOVOLTAICAS","46%",.60,"104px"],
    ["ENCAPSULANTE - EVA","55%",.66,"112px"],
    ["BACKSHEET","64%",.72,"130px"],
    ["CAIXA DE JUNÇÃO","75%",.78,"86px"],
    ["CONECTORES","82%",.84,"66px"]
  ];
  const labelsFrag=document.createDocumentFragment();
  const labelEls=rows.map(([text,top,t,line])=>{
    const row=document.createElement("div");
    row.className="pe-label-row";
    row.style.top=top;
    row.style.opacity="0";
    const dot=document.createElement("div");dot.className="pe-label-dot";
    const ln=document.createElement("div");ln.className="pe-label-line";ln.style.width=line;
    const txt=document.createElement("div");txt.className="pe-label-text";txt.textContent=text;
    row.appendChild(dot);row.appendChild(ln);row.appendChild(txt);
    labelsFrag.appendChild(row);
    return{row,t};
  });
  labelsWrap.appendChild(labelsFrag);

  function applyVars(){
    const vh=window.innerHeight||800;
    root.style.setProperty("--gap",(vh*0.092).toFixed(1)+"px");
    root.style.setProperty("--shift",(vh*0.15).toFixed(1)+"px");
  }

  let ticking=false;
  function onScroll(){
    if(ticking)return;
    ticking=true;
    requestAnimationFrame(()=>{
      applyVars();
      const r=driver.getBoundingClientRect();
      const span=r.height-window.innerHeight;
      const raw=span>0?-r.top/span:0;
      const p=Math.max(0,Math.min(1,raw));
      root.style.setProperty("--p",p.toFixed(4));
      labelEls.forEach(({row,t})=>{
        const op=Math.max(0,Math.min(1,(p-t)*8));
        row.style.opacity=op.toFixed(3);
      });
      ticking=false;
    });
  }

  window.addEventListener("scroll",onScroll,{passive:true});
  window.addEventListener("resize",onScroll);
  applyVars();
  onScroll();
})();
