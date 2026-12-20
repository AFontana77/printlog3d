"use client";

import { MATERIAL_PROFILES } from "@/lib/materials";
import { useState, type ReactNode } from "react";
import ui from "./BuyerTools.module.css";

function Panel({id, title, intro, children}: {id:string; title:string; intro:string; children:ReactNode}) {
  return <section className={ui.panel} id={id} aria-labelledby={id+"-title"}>
    <h2 id={id+"-title"}>{title}</h2><p>{intro}</p>{children}
  </section>;
}

function Choice({label,options,value,change}:{label:string;options:string[];value:number;change:(i:number)=>void}) {
  return <label>{label}<select value={value} onChange={e=>change(Number(e.target.value))}>
    {options.map((name,i)=><option key={name} value={i}>{name}</option>)}
  </select></label>;
}

function Amount({label,value,change,max=1000000,min=0,step="any"}:{label:string;value:string;change:(v:string)=>void;max?:number;min?:number;step?:string}) {
  return <label>{label}<input type="number" step={step} min={min} max={max} required value={value} onChange={e=>change(e.target.value)} /></label>;
}

export default function BuyerTools(){
 const [index,set]=useState(0),[caseType,enclose]=useState(0),[hot,changeHot]=useState("250"),[bed,changeBed]=useState("90"),[issue,choose]=useState(0);
 const m=MATERIAL_PROFILES[index];
 const min=(s:string)=>Number(s.match(/\d+/)?.[0]??NaN);
 const valid=+hot>0&&+hot<=600&&bed!==""&&+bed>=0&&+bed<=250;
 const result=!valid?"Enter valid machine limits.":!Number.isFinite(min(m.printTempC)+min(m.bedTempC))?"Read the material notes for this profile.":+hot<min(m.printTempC)||+bed<min(m.bedTempC)?"At least one machine limit falls below the typical range.":!caseType&&m.enclosure==="Required"?"This profile calls for an enclosure.":"Temperature ranges overlap. Check your specific spool and machine manual.";
 return <Panel id="material-check" title="Check a filament against your printer" intro="Use the continuous limits published for your printer. The example limits are editable.">
 <div className={ui.fields}><Choice label="Material" value={index} change={set} options={MATERIAL_PROFILES.map(x=>x.category)}/>
 <Choice label="Printer" value={caseType} change={enclose} options={["Open frame","Enclosed"]}/>
 <Amount label="Nozzle limit (°C)" value={hot} change={changeHot} min={1} max={600}/><Amount label="Bed limit (°C)" value={bed} change={changeBed} max={250}/></div>
 <output>{m.category} · {result}</output>
 <p>Typical nozzle {m.printTempC}°C · bed {m.bedTempC}°C · enclosure {m.enclosure.toLowerCase()}.</p>
 <p><a href={"/library/"+m.slug}>Read the full {m.category} profile</a></p>
 <div className={ui.fields}><Choice label="What are you seeing?" value={issue} change={choose} options={["Choose a symptom","Strings between parts","Bubbles or popping","Other print failure"]}/></div>
 {issue>0&&<p><a href={["","/3d-print-stringing","/how-to-dry-filament","/3d-printer-troubleshooting"][issue]}>{["","Check stringing causes","Check for moisture","Find your print defect"][issue]}</a></p>}
 <small>Range screening only. Check nozzle material, feed path, ventilation and all manufacturer limits before using a new filament.</small>
 </Panel>;
}

