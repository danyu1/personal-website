"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import type { Visual } from "./work-data";
import lightingStyle from "./lighting-analysis.module.css";

const palette = ["#70c3d4", "#e7ac62", "#b3a1e8", "#e68bb2"];
const categories = ["AA", "AB", "BA", "BB"];
const names: Record<string,string> = {AA:"Strong / persistent",AB:"Strong → weak",BA:"Weak → strong",BB:"Weak / persistent"};
function Chip({active,children,onClick}:{active:boolean;children:React.ReactNode;onClick:()=>void}) {return <button type="button" className={active?"evidence-chip chosen":"evidence-chip"} aria-pressed={active} onClick={onClick}>{children}</button>}
function Box({children,label}:{children:React.ReactNode;label:string}) {return <div className="evidence-box"><div className="evidence-label">{label}</div>{children}</div>}
function Slider({label,value,min,max,onChange}:{label:string;value:number;min:number;max:number;onChange:(n:number)=>void}){return <label className="evidence-slider"><span>{label}: {value}</span><input type="range" min={min} max={max} value={value} onChange={e=>onChange(Number(e.target.value))}/></label>}
type Point={PC1:number;PC2:number;PC3:number;Category:string};
function LatentDemo(){
 const [points,setPoints]=useState<Point[]>([]),[angle,setAngle]=useState(24),[mode,setMode]=useState("PC1 / PC2"),[hidden,setHidden]=useState<string[]>([]),[failed,setFailed]=useState(false);
 useEffect(()=>{let active=true;fetch("/data/latent_pca.json").then(r=>{if(!r.ok)throw Error("data");return r.json()}).then(d=>{if(active)setPoints(d.points)}).catch(()=>{if(active)setFailed(true)});return()=>{active=false}},[]);
 const normalized=useMemo(()=>{if(!points.length)return [];const keys=["PC1","PC2","PC3"] as const;const extent=keys.map(k=>Math.max(...points.map(p=>Math.abs(p[k])),0.001));return points.map(p=>({x:p.PC1/extent[0],y:p.PC2/extent[1],z:p.PC3/extent[2],c:p.Category}))},[points]);
 const a=angle*Math.PI/180;
 const projection=normalized.filter(p=>!hidden.includes(p.c)).map(p=>({x:mode==="Rotate 3D"?p.x*Math.cos(a)-p.z*Math.sin(a):mode==="PC1 / PC2"?p.x:p.y,y:mode==="Rotate 3D"?p.y*.76+(p.x*Math.sin(a)+p.z*Math.cos(a))*.43:mode==="PC1 / PC2"?p.y:p.z,c:p.c}));
 return <Box label="Latent space · recorded PCA data"><svg viewBox="0 0 500 275" role="img" aria-label="Exploratory PCA scatter of original climate-model latent data"><g stroke="#353b43" strokeWidth=".8">{Array.from({length:7},(_,i)=><path key={i} d={`M${40+i*70} 24V242 M40 ${24+i*36.333}H460`}/>)}</g><path d="M40 242H460 M40 242V24" stroke="#81909a" fill="none"/>{projection.map((p,i)=><circle key={i} cx={250+p.x*180} cy={131-p.y*94} r="2.3" fill={palette[categories.indexOf(p.c)]??"#888"} opacity=".73"/>)}<text x="250" y="266" textAnchor="middle" className="chart-label">{mode==="Rotate 3D"?"Rotated PC1 / PC3":mode==="PC1 / PC2"?"PC1 (normalized)":"PC2 (normalized)"}</text><text x="44" y="17" className="chart-label">{mode==="Rotate 3D"?"PC2 + depth":mode==="PC1 / PC2"?"PC2":"PC3"}</text>{!points.length&&<text x="250" y="125" textAnchor="middle" fill="#acb6c0">{failed?"Dataset unavailable":"Loading…"}</text>}</svg><div className="evidence-controls"><div className="control-row">{["PC1 / PC2","PC2 / PC3","Rotate 3D"].map(x=><Chip key={x} active={x===mode} onClick={()=>setMode(x)}>{x}</Chip>)}</div>{mode==="Rotate 3D"&&<Slider label="Rotation °" value={angle} min={0} max={360} onChange={setAngle}/>}<div className="control-row">{categories.map((c,i)=><Chip key={c} active={!hidden.includes(c)} onClick={()=>setHidden(xs=>xs.includes(c)?xs.filter(x=>x!==c):[...xs,c])}><span className="legend-dot" style={{background:palette[i]}}/>{c}<span className="sr-only">{names[c]}</span></Chip>)}<span className="evidence-small">{projection.length} points</span></div></div></Box>
}
function Gallery({label,items}:{label:string;items:{src:string;caption:string}[]}) {
 const [index,setIndex]=useState(0); const item=items[index];
 return <Box label={label}><div className="image-stage"><Image src={item.src} alt={item.caption} fill sizes="(max-width: 750px) 90vw, 510px" style={{objectFit:"contain"}}/></div><div className="gallery-toolbar"><button type="button" className="gallery-arrow" onClick={()=>setIndex(i=>(i+items.length-1)%items.length)} aria-label="Previous image">‹</button><span aria-live="polite">{item.caption}<small>{index+1} / {items.length}</small></span><button type="button" className="gallery-arrow" onClick={()=>setIndex(i=>(i+1)%items.length)} aria-label="Next image">›</button></div><div className="gallery-dots" aria-label="Choose image">{items.map((x,i)=><button type="button" key={x.src} className={index===i?"active":""} aria-label={x.caption} aria-pressed={index===i} onClick={()=>setIndex(i)}/>)}</div></Box>
}
function RendererShowcase(){
 const [view,setView]=useState(0);
 return <Box label="Original volume renderer · December 2026"><div className="render-stage"><Image src={`/images/portfolio/render-teddy-${view}.webp`} alt={`Original volume rendering of a teddy bear CT scan, view ${view+1} of nine`} fill sizes="(max-width: 750px) 90vw, 510px" style={{objectFit:"contain"}}/><button type="button" className="render-arrow left" onClick={()=>setView(v=>(v+8)%9)} aria-label="Previous render view">‹</button><button type="button" className="render-arrow right" onClick={()=>setView(v=>(v+1)%9)} aria-label="Next render view">›</button></div><div className="evidence-controls"><Slider label="Camera view" value={view+1} min={1} max={9} onChange={n=>setView(n-1)}/><div className="timing-row"><span>Original <strong>21.60 s</strong></span><span>Optimized <strong>13.39 s</strong></span></div></div></Box>
}
type EventResult={event:string;men:number|null;women:number|null};
type Results={source:string;groups:{group:string;unit:string;events:EventResult[]}[]};
function FlightResults(){
 const [data,setData]=useState<Results|null>(null),[failed,setFailed]=useState(false),[group,setGroup]=useState(0);
 useEffect(()=>{let active=true;fetch("/data/portfolio/flightphase-validation-mae.json").then(r=>{if(!r.ok)throw Error();return r.json()}).then(d=>{if(active)setData(d)}).catch(()=>{if(active)setFailed(true)});return()=>{active=false}},[]);
 if(!data)return <Box label="Validation MAE"><p className="evidence-small">{failed?"Results unavailable":"Loading recorded results…"}</p></Box>;
 const selected=data.groups[group];
 return <Box label="FlightPhase · validation mean absolute error"><div className="evidence-controls"><div className="control-row">{data.groups.map((g,i)=><Chip key={g.group} active={group===i} onClick={()=>setGroup(i)}>{g.group}</Chip>)}</div></div><table className="data-table"><thead><tr><th>Event</th><th>Men ({selected.unit})</th><th>Women ({selected.unit})</th></tr></thead><tbody>{selected.events.map(e=><tr key={e.event}><td>{e.event}</td><td>{e.men===null?"—":e.men.toFixed(3)}</td><td>{e.women===null?"—":e.women.toFixed(3)}</td></tr>)}</tbody></table><a className="data-source" target="_blank" rel="noreferrer" href={data.source}>Original validation CSV</a></Box>
}
function Transcript({kind}:{kind:"allocator"|"shell"}) {
 const [text,setText]=useState("Loading output…");
 useEffect(()=>{let active=true;fetch(`/data/portfolio/${kind}-observed.txt`).then(r=>{if(!r.ok)throw Error();return r.text()}).then(s=>{if(active)setText(s)}).catch(()=>{if(active)setText("Output unavailable")});return()=>{active=false}},[kind]);
 return <Box label="Observed program output · original implementation rerun"><pre className="actual-transcript" tabIndex={0}>{text}</pre></Box>
}
const img=(name:string)=>`/images/portfolio/${name}.webp`;
const prior=[{src:img("prior-dashboard"),caption:"Dashboard"},{src:img("prior-mechanical"),caption:"Mechanical mode"},{src:img("prior-fundamental"),caption:"Fundamental mode"}];
const git=[{src:img("git-firstcommit"),caption:"First commit"},{src:img("git-secondcommit"),caption:"Second commit"},{src:img("git-thirdcommit"),caption:"Third commit"},{src:img("git-lastcommit"),caption:"Last commit"}];
const nfl=[{src:img("nfl-test-evaluation"),caption:"Held-out ROC and logistic confusion matrix"},{src:img("nfl-importance"),caption:"Permutation importance"},{src:img("nfl-distributions"),caption:"40-yard dash by weight and position"},{src:img("nfl-correlations"),caption:"Feature correlations"},{src:img("nfl-pca"),caption:"PCA analysis"},{src:img("nfl-clusters"),caption:"Silhouette analysis"},{src:img("nfl-cluster-profiles"),caption:"Cluster profiles"},{src:img("nfl-position-rate"),caption:"Early-round prevalence and missing data"}];
type ToFSample={sensor:string;depths:(number|null)[];fit:number[];rmse:number;mean:number;validCount:number};
type ToFData={source:string;samples:ToFSample[]};
function ToFVisual(){
 const [data,setData]=useState<ToFData|null>(null),[failed,setFailed]=useState(false),[sensor,setSensor]=useState(0),[angle,setAngle]=useState(30),[mode,setMode]=useState("Plane fit");
 useEffect(()=>{let active=true;fetch("/data/portfolio/tof-local-review.json").then(r=>{if(!r.ok)throw Error("Not available");return r.json()}).then(d=>{if(active)setData(d)}).catch(()=>{if(active)setFailed(true)});return()=>{active=false}},[]);
 if(!data)return <Box label="SPAD sensor geometry · method overview">{failed?<><svg viewBox="0 0 500 235" role="img" aria-label="Schematic of an eight by eight time-of-flight sensor grid and surface plane estimation, no measured data"><g transform="translate(24 25)">{Array.from({length:64},(_,i)=><rect key={i} x={(i%8)*20} y={Math.floor(i/8)*20} width="16" height="16" rx="2" fill="#293c46" stroke="#8bb5c7" strokeWidth=".8"/>)}<text x="0" y="184" fill="#b2cbd5" fontSize="12">8 × 8 sensor geometry</text></g><path d="M205 100h45m-9 -6 9 6 -9 6" stroke="#a1cce0" strokeWidth="2" fill="none"/><g transform="translate(268 35)"><polygon points="0,85 92,25 190,72 98,132" fill="#8dc4da25" stroke="#a1cce0" strokeWidth="1.5"/>{[.25,.5,.75].map(t=><g key={t}><line x1={92*t} y1={85-60*t} x2={98+92*t} y2={132-60*t} stroke="#8dc4da60"/><line x1={98*t} y1={85+47*t} x2={92+98*t} y2={25+47*t} stroke="#8dc4da60"/></g>)}<text x="6" y="164" fill="#b2cbd5" fontSize="12">Surface plane estimation</text></g></svg><div className="evidence-controls"><p className="evidence-small">Method schematic only: valid depth zones → least-squares plane fit → residual analysis. Actual bench captures are withheld pending publication clearance.</p></div></>:<div className="evidence-controls"><p className="evidence-small">Loading sensor visual…</p></div>}</Box>;
 const sample=data.samples[sensor], [a,b,c]=sample.fit, rad=angle*Math.PI/180;
 const points=sample.depths.flatMap((z,i)=>z===null?[]:[{i,x:i%8-3.5,y:Math.floor(i/8)-3.5,z}]);
 const fit=(x:number,y:number)=>a*x+b*y+c;
 const corners3d=[[-3.8,-3.8],[3.8,-3.8],[3.8,3.8],[-3.8,3.8]];
 const spread=Math.max(...points.map(p=>Math.abs(p.z-sample.mean)),...corners3d.map(([x,y])=>Math.abs(fit(x,y)-sample.mean)),1);
 const residuals=points.map(p=>p.z-fit(p.x,p.y)), maxRes=Math.max(...residuals.map(Math.abs),1);
 const project=(x:number,y:number,z:number)=>[250+31*(x*Math.cos(rad)-y*Math.sin(rad)),140+14*(x*Math.sin(rad)+y*Math.cos(rad))-(z-sample.mean)/spread*78];
 const corners=corners3d.map(([x,y])=>project(x,y,fit(x,y)).join(",")).join(" ");
 const color=(r:number)=>r>=0?`rgba(229,166,101,${.35+.65*Math.abs(r)/maxRes})`:`rgba(114,195,222,${.35+.65*Math.abs(r)/maxRes})`;
 const min=Math.min(...points.map(p=>p.z)),max=Math.max(...points.map(p=>p.z));
 return <Box label="Original SPAD bench capture · private local review">
 <div className="evidence-controls"><div className="control-row">{data.samples.map((s,i)=><Chip key={s.sensor} active={sensor===i} onClick={()=>setSensor(i)}>{s.sensor}</Chip>)}</div><div className="control-row">{["Plane fit","Depth grid","Residuals"].map(m=><Chip key={m} active={mode===m} onClick={()=>setMode(m)}>{m}</Chip>)}</div></div>
 {mode==="Plane fit"?<svg viewBox="0 0 500 280" role="img" aria-label="Original background-surface depth measurements with fitted coordinate-grid plane"><polygon points={corners} fill="#8dc4da25" stroke="#a1cce0" strokeWidth="1.5"/>{[-3.5,-1.75,0,1.75,3.5].map((x,i)=>{const [x1,y1]=project(x,-3.8,fit(x,-3.8)),[x2,y2]=project(x,3.8,fit(x,3.8));return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#8dc4da50"/>})}{points.map((p,i)=>{const [x,y]=project(p.x,p.y,p.z),[fx,fy]=project(p.x,p.y,fit(p.x,p.y));return <g key={p.i}><line x1={x} y1={y} x2={fx} y2={fy} stroke={color(residuals[i])} strokeWidth="1.2"/><circle cx={x} cy={y} r="3.8" fill={color(residuals[i])} stroke="#e4edf2" strokeWidth=".5"><title>{`Row ${Math.floor(p.i/8)+1}, column ${p.i%8+1}: ${p.z} mm; residual ${residuals[i].toFixed(1)} mm`}</title></circle></g>})}<text x="20" y="266" className="chart-label">Sensor-grid row/column indices · depth (mm)</text></svg>:<div className="tof-grid" role="img" aria-label={mode==="Depth grid"?"Original measured depths in millimeters; missing zones left blank":"Measured minus fitted depth in millimeters; missing zones left blank"}>{sample.depths.map((z,i)=>{const v=z===null?null:mode==="Depth grid"?z:z-fit(i%8-3.5,Math.floor(i/8)-3.5);return <div key={i} style={{background:v===null?"#242a30":mode==="Depth grid"?`rgba(98,180,210,${.16+.64*(v-min)/(max-min||1)})`:color(v),opacity:v===null?.65:1}} title={v===null?"No valid return":`Row ${Math.floor(i/8)+1}, column ${i%8+1}: ${v.toFixed(1)} mm`}>{v===null?"—":Math.round(v)}</div>})}</div>}
 <div className="evidence-controls">{mode==="Plane fit"&&<Slider label="Rotation °" value={angle} min={0} max={360} onChange={setAngle}/>}<div className="timing-row"><span>Valid zones <strong>{sample.validCount}/64</strong></span><span>Depth residual RMSE <strong>{sample.rmse.toFixed(1)} mm</strong></span></div><span className="evidence-small">No-palm baseline capture. Missing or invalid zones remain blank. The fitted depth plane uses least squares over grid indices and is not calibrated 3D geometry or a palm-recognition performance metric.</span></div>
 <span className="data-source">{data.source} · Not cleared for public release</span></Box>
}
type LuminanceSummary={pixels:number;mean:number;std:number;p05:number;p50:number;p95:number;ratio:number;cv:number;profile:number[];histogram:number[]};
type LightingData={source:string;imageSha256:string;shape:[number,number];roi:{origin:number[];length:number[];width:number[]};histogramBinWidth:number;globalSummary:LuminanceSummary;transects:LuminanceSummary[]};
function LightingVisual(){
 const [data,setData]=useState<LightingData|null>(null),[mode,setMode]=useState<"profile"|"histogram">("profile"),[selected,setSelected]=useState<number|null>(null),[failed,setFailed]=useState(false);
 useEffect(()=>{let active=true;fetch("/data/portfolio/lighting-forearm-analysis.json").then(r=>{if(!r.ok)throw Error("data");return r.json()}).then(d=>{if(active)setData(d)}).catch(()=>{if(active)setFailed(true)});return()=>{active=false}},[]);
 if(!data)return <Box label="Regional illumination · measured forearm capture"><p className="evidence-small">{failed?"Analysis unavailable":"Loading measured pixels."}</p></Box>;
 const summary=selected===null?data.globalSummary:data.transects[selected], [h,w]=data.shape;
 const {origin,length,width}=data.roi;
 const roiPoint=(u:number,v:number)=>[origin[0]+u*length[0]+v*width[0],origin[1]+u*length[1]+v*width[1]];
 const polygon=(u0:number,u1:number)=>[roiPoint(u0,0),roiPoint(u1,0),roiPoint(u1,1),roiPoint(u0,1)].map(p=>p.join(",")).join(" ");
 const sx=(x:number)=>48+x*394, sy=(y:number,max:number)=>182-y/max*148;
 const maxL=Math.max(40,Math.ceil(Math.max(...data.transects.flatMap(s=>s.profile),summary.p95)/10)*10);
 const line=(profile:number[])=>profile.map((y,i)=>(i?"L":"M")+sx((i+.5)/profile.length).toFixed(2)+" "+sy(y,maxL).toFixed(2)).join(" ");
 const maxBin=Math.max(16,...[data.globalSummary,...data.transects].map(s=>s.histogram.reduce((last,count,i)=>count?i+1:last,0)));
 const histMax=maxBin*data.histogramBinWidth;
 const hist=summary.histogram.slice(0,maxBin).map(n=>n/summary.pixels*100);
 const maxHist=Math.max(5,Math.ceil(Math.max(...hist)/5)*5);
 const title=selected===null?"All six transects":`Transect ${selected+1} of 6`;
 return <Box label="Regional illumination · measured forearm capture">
 <div className={lightingStyle.dashboard}>
  <div className={lightingStyle.header}><div><strong>Lighting uniformity diagnostic</strong><span>Capture analysis / personal test image</span></div><span className={lightingStyle.badge}><i/> Measured</span></div>
  <div className={lightingStyle.sample}>
   <figure className={lightingStyle.photoFigure}><div className={lightingStyle.photo} style={{aspectRatio:w/h}}>
    <Image src="/images/portfolio/lighting-forearm.webp" alt="Personal forearm photograph showing directional side lighting" fill sizes="(max-width:730px) 45vw, 185px" style={{objectFit:"contain"}}/>
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label="Manually annotated forearm region with six transverse measurement strips">
     <polygon points={polygon(0,1)} fill="#6ec7dc20" stroke="#f3f8fb" strokeWidth="5" strokeLinejoin="round"/>
     {selected!==null&&<polygon points={polygon(selected/6,(selected+1)/6)} fill="#6ec7dc66" stroke="#8ce6f3" strokeWidth="6"/>}
     {Array.from({length:6},(_,i)=>{const p=roiPoint(i/6,0),q=roiPoint(i/6,1),label=roiPoint((i+.5)/6,.5);return <g key={i}>{i>0&&<line x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke="#f3f8fb" strokeWidth="3" strokeDasharray="10 8"/>}<circle cx={label[0]} cy={label[1]} r="18" fill={selected===i?"#9be0ee":"#192228e0"} stroke="#dceaf0" strokeWidth="2"/><text x={label[0]} y={label[1]+7} textAnchor="middle" fontSize="21" fontWeight="650" fill={selected===i?"#16232a":"#f3f9fc"}>{i+1}</text></g>})}
    </svg>
   </div><figcaption>Manually marked forearm ROI</figcaption></figure>
   <div className={lightingStyle.stats} aria-live="polite">
    <span className={lightingStyle.statsTitle}>{title}</span>
    <dl><div><dt>Variation (CV)</dt><dd>{summary.cv.toFixed(1)}<small>%</small></dd></div><div><dt>P95 / P05</dt><dd>{summary.ratio.toFixed(2)}<small>×</small></dd></div><div><dt>Mean luminance</dt><dd>{summary.mean.toFixed(1)}<small>%</small></dd></div><div><dt>Analyzed pixels</dt><dd>{summary.pixels.toLocaleString("en-US")}</dd></div></dl>
   </div>
  </div>
  <div className={lightingStyle.controls}><span>Sample strip</span><div className="control-row"><Chip active={selected===null} onClick={()=>setSelected(null)}>All</Chip>{data.transects.map((_,i)=><Chip key={i} active={selected===i} onClick={()=>setSelected(i)}>{i+1}</Chip>)}</div></div>
  <div className={lightingStyle.chart}>
   <div className={lightingStyle.chartTop}><div><strong>{mode==="profile"?"Transverse luminance profile":"Luminance distribution"}</strong><span>{mode==="profile"?"12 equal-width bins per transect":"2.5-point histogram bins · selected ROI"}</span></div><div className="control-row"><Chip active={mode==="profile"} onClick={()=>setMode("profile")}>Profile</Chip><Chip active={mode==="histogram"} onClick={()=>setMode("histogram")}>Histogram</Chip></div></div>
   <svg viewBox="0 0 475 222" role="img" aria-label={mode==="profile"?"Measured relative luminance versus position across the forearm":"Distribution of measured relative luminance within the selected forearm region"}>
   {mode==="profile"?<>
    {[0,10,20,30,40].filter(t=>t<=maxL).map(t=><g key={t}><path d={`M48 ${sy(t,maxL)}H442`} stroke="#39444c" strokeWidth=".7"/><text x="41" y={sy(t,maxL)+4} textAnchor="end" className={lightingStyle.chartLabel}>{t}</text></g>)}
    {[0,.25,.5,.75,1].map(t=><g key={t}><path d={`M${sx(t)} 34V182`} stroke="#39444c" strokeWidth=".7"/><text x={sx(t)} y="199" textAnchor="middle" className={lightingStyle.chartLabel}>{Math.round(t*100)}%</text></g>)}
    {data.transects.map((s,i)=><path key={i} d={line(s.profile)} stroke={i===selected?"#92dae9":"#8796a3"} strokeWidth={i===selected?"0":"1.2"} opacity={selected===null?".42":".23"} fill="none"/>)}
    <path d={line(summary.profile)} stroke="#8ce1e9" strokeWidth="2.7" fill="none" strokeLinejoin="round" strokeLinecap="round"/>
    {summary.profile.map((y,i)=><circle key={i} cx={sx((i+.5)/summary.profile.length)} cy={sy(y,maxL)} r="3.2" fill="#9ee8ef" stroke="#1f323b" strokeWidth=".8"><title>{`Bin ${i+1}: ${y.toFixed(2)}% relative luminance`}</title></circle>)}
    <text x="14" y="17" className={lightingStyle.chartLabel}>Relative luminance (%)</text><text x="245" y="215" textAnchor="middle" className={lightingStyle.chartLabel}>Position across forearm</text>
   </>:<>
    {[0,maxHist/2,maxHist].map(t=><g key={t}><path d={`M48 ${sy(t,maxHist)}H442`} stroke="#39444c" strokeWidth=".7"/><text x="41" y={sy(t,maxHist)+4} textAnchor="end" className={lightingStyle.chartLabel}>{t.toFixed(1)}%</text></g>)}
    {hist.map((p,i)=><rect key={i} x={sx(i/maxBin)+1} y={sy(p,maxHist)} width={394/maxBin-2} height={p/maxHist*148} rx="1" fill="#75b9d4"><title>{`${(i*data.histogramBinWidth).toFixed(1)}–${((i+1)*data.histogramBinWidth).toFixed(1)}% luminance: ${summary.histogram[i].toLocaleString("en-US")} pixels (${p.toFixed(2)}%)`}</title></rect>)}
    {[{v:summary.p05,label:"P05"},{v:summary.p50,label:"P50"},{v:summary.p95,label:"P95"}].map(({v,label})=><g key={label}><path d={`M${sx(v/histMax)} 28V182`} stroke={label==="P50"?"#dbebef":"#f1ba82"} strokeWidth="1.2" strokeDasharray="4 3"/><text x={sx(v/histMax)} y="23" textAnchor="middle" fill={label==="P50"?"#e0edf1":"#f1ba82"} fontSize="10">{label}</text></g>)}
    {Array.from({length:5},(_,i)=>i/4).map(t=><text key={t} x={sx(t)} y="199" textAnchor="middle" className={lightingStyle.chartLabel}>{(t*histMax).toFixed(0)}%</text>)}
    <text x="14" y="12" className={lightingStyle.chartLabel}>Share of pixels (%)</text><text x="245" y="215" textAnchor="middle" className={lightingStyle.chartLabel}>Relative luminance (%)</text>
   </>}
   <path d="M48 34V182H442" fill="none" stroke="#82909a" strokeWidth="1"/>
   </svg>
   <div className={lightingStyle.readout} aria-live="polite">{mode==="profile"?<><i/><span>Mean profile: <strong>{summary.profile[0].toFixed(1)}%</strong> → <strong>{summary.profile.at(-1)?.toFixed(1)}%</strong> across the sampled region.</span></>:<><i/><span>P05 <strong>{summary.p05.toFixed(1)}%</strong> · Median <strong>{summary.p50.toFixed(1)}%</strong> · P95 <strong>{summary.p95.toFixed(1)}%</strong></span></>}</div>
  </div>
  <div className={lightingStyle.method}><span>METHOD</span> sRGB → linear RGB → relative luminance → spatial sampling. CV = σ / μ; P95 / P05 is a robust brightness ratio. Pixel values reflect both scene reflectance and lighting; not clinical thresholds, segmentation output or a model benchmark.</div>
  <span className={lightingStyle.credit}>Source: own forearm photo · 900 × 1,200 px · metadata removed</span>
 </div></Box>
}
type ScoreRow={label:string;question:string;coverage:number;score:number;url:string};
function PeerScores(){
 const [rows,setRows]=useState<ScoreRow[]>([]),[selected,setSelected]=useState(0);
 useEffect(()=>{fetch("/data/portfolio/metaculus-peer-scores.json").then(r=>r.json()).then(d=>setRows(d.records)).catch(()=>setRows([]))},[]);
 if(!rows.length)return <p className="evidence-small">Loading public question scores…</p>;
 const min=Math.min(...rows.map(r=>r.score),-15),max=Math.max(...rows.map(r=>r.score),1),zero=-min/(max-min)*100;
 const active=rows[selected];
 return <div className="peer-chart"><p className="evidence-small">Selected 2026 Bridgewater tournament questions · peer scores relative to other forecasters.</p><div className="peer-rows">{rows.map((r,i)=><button key={r.label} type="button" aria-pressed={selected===i} onClick={()=>setSelected(i)} className={selected===i?"peer-row current":"peer-row"}><span>{r.label}</span><div className="peer-track"><i style={{left:zero+"%"}}/><b style={{left:(r.score>=0?zero:zero+r.score/(max-min)*100)+"%",width:Math.abs(r.score)/(max-min)*100+"%",background:r.score>=0?"#86bdd1":"#d99785"}}/></div><strong>{r.score.toFixed(1)}</strong></button>)}</div><div className="peer-detail" aria-live="polite"><span>{active.question}</span><small>Peer score: {active.score.toFixed(3)} · Coverage: {active.coverage.toFixed(1)}%</small><a className="data-source" target="_blank" rel="noreferrer" href={active.url}>View original question</a></div><a href="https://www.metaculus.com/contributions/peer/287476/?duration=1&year=2026" className="data-source" target="_blank" rel="noreferrer">Official peer score contribution table · Dec 25, 2026</a></div>
}
function ForecastRecord(){
 const [tab,setTab]=useState("Competition");
 return <Box label="Metaculus · verified public record"><div className="evidence-controls"><div className="control-row">{["Competition","Track record","Scored questions"].map(t=><Chip key={t} active={t===tab} onClick={()=>setTab(t)}>{t}</Chip>)}</div></div>{tab==="Competition"?<div className="forecast-record"><div className="forecast-highlight"><span>Undergraduate performance</span><strong>Top 5%</strong><p>Approximately 95th percentile · ranked 67th of 1,350+ undergraduates</p><div className="percentile-track" role="img" aria-label="Approximately the 95th percentile"><div style={{width:"95%"}}/></div></div><div className="rank-pair"><div><span>Open division rank</span><strong>124<sup>th</sup></strong></div><div><span>Global participants</span><strong>7,000+</strong></div></div><div className="forecast-context">700+ schools · 93 countries · 7,000+ global entrants (not the scored open denominator).</div><div className="forecast-score"><span>2026 contest points</span><strong>968.8</strong></div><a className="data-source" href="https://www.metaculus.com/bridgewater/leaderboards/" target="_blank" rel="noreferrer">Official leaderboard · Dec 25, 2026</a><a className="data-source" href="https://www.linkedin.com/posts/metaculus_were-not-playing-favorites-but-the-data-activity-7452086761100554241-UB6Y" target="_blank" rel="noreferrer">Organizer: undergraduate field size</a><a className="data-source" href="https://www.linkedin.com/posts/metaculus_bridgewater-x-metaculus-2026-activity-7440781754489143296-9JEk" target="_blank" rel="noreferrer">Organizer: global participation</a></div>:tab==="Scored questions"?<PeerScores/>:<div className="forecast-record"><div className="rank-pair"><div><span>Predictions</span><strong>290</strong></div><div><span>Questions predicted</span><strong>57</strong></div></div><div className="forecast-track"><div style={{width:`${52/57*100}%`}}/><span>52 of 57 questions scored</span></div><div className="forecast-score"><span>Average peer score</span><strong>17.61</strong></div><a className="data-source" href="https://www.metaculus.com/accounts/profile/287476/track-record/" target="_blank" rel="noreferrer">Public profile-wide track record · Dec 25, 2026</a></div>}</Box>
}
export default function WorkVisual({kind}:{kind:Visual}){
 switch(kind){case "latent":return <LatentDemo/>;case "renderer":return <RendererShowcase/>;case "prior":return <Gallery label="Original interface screenshots" items={prior}/>;case "forecast":return <FlightResults/>;case "git":return <Gallery label="Original project screenshots" items={git}/>;case "allocator":return <Transcript kind="allocator"/>;case "shell":return <Transcript kind="shell"/>;case "combine":return <Gallery label="Original NFL combine notebook figures" items={nfl}/>;case "tof":return <ToFVisual/>;case "lighting":return <LightingVisual/>;case "bridgewater":return <ForecastRecord/>;default:return null}
}
