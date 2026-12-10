"use client";

import { useMemo, useState } from "react";

import { compareAgencies, exportCsv, makeCalendar, scriptStats, type Agency, type CalendarItem } from "@/lib/practical-tools";
import type { ToolSlug } from "@/lib/youtube-tools";

function downloadCsv(name: string, rows: (string | number | null)[][]) {
  const blob = new Blob(["\uFEFF" + exportCsv(rows)], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = name;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const fieldClass = "min-h-11 w-full min-w-0 rounded-lg border border-line bg-bg px-3 py-2 text-text focus-visible:outline-2 focus-visible:outline-accent";
const labelClass = "grid gap-1 text-[14px] font-medium text-text";

function ScriptDuration() {
  const [script, setScript] = useState("");
  const [wpm, setWpm] = useState(140);
  const [target, setTarget] = useState(8);
  const result = useMemo(() => scriptStats(script, wpm, target), [script, wpm, target]);
  return <div className="grid gap-6 p-5 md:p-7 lg:grid-cols-[1.1fr_.9fr]">
    <div className="space-y-4">
      <label className={labelClass}>Paste your YouTube script
        <textarea aria-label="Paste video script" className={fieldClass + " min-h-64 resize-y"} maxLength={200000} value={script} onChange={e => setScript(e.target.value)} placeholder="Paste your spoken narration here. Headings and production notes count as words unless you remove them."/>
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label className={labelClass}>Speaking speed (WPM)
          <input className={fieldClass} type="number" min={80} max={250} value={wpm} onChange={e=>setWpm(Math.min(250,Math.max(80,Number(e.target.value)||80)))}/>
        </label>
        <label className={labelClass}>Target length (minutes)
          <input className={fieldClass} type="number" min={1} max={120} value={target} onChange={e=>setTarget(Math.min(120,Math.max(1,Number(e.target.value)||1)))}/>
        </label>
      </div>
      <button type="button" onClick={()=>setScript("")} className="min-h-11 rounded-full border border-line px-5 font-medium hover:border-accent">Clear script</button>
    </div>
    <section aria-live="polite" className="rounded-xl bg-surface p-5">
      <p className="text-[14px] font-semibold text-text-2">Estimated spoken duration</p>
      <p className="mt-2 text-[38px] font-bold tabular-nums">{result.minutes}m {String(result.remainderSeconds).padStart(2,"0")}s</p>
      <dl className="mt-5 divide-y divide-line">
        {([["Words",result.words],["Characters",result.characters],["Target words",result.targetWords],["Words over/under target",result.difference]] as const).map(([name,value])=><div key={name} className="flex justify-between gap-4 py-3"><dt className="text-text-2">{name}</dt><dd className="font-semibold tabular-nums">{value.toLocaleString()}</dd></div>)}
      </dl>
      <p className="mt-5 text-[14px] leading-relaxed text-text-2">Duration = word count ÷ speaking speed. Pauses, demonstrations, visuals and editing are not included. This is a planning estimate, not an exact runtime.</p>
    </section>
  </div>;
}

function ContentCalendar() {
  const now = new Date();
  const today = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,"0")}-${String(now.getDate()).padStart(2,"0")}`;
  const [start,setStart] = useState(today);
  const [weeks,setWeeks] = useState(4);
  const [weekly,setWeekly] = useState(2);
  const [niche,setNiche] = useState("YouTube for small business");
  const [topics,setTopics] = useState("How to start a channel\nWhat YouTube videos cost\nChannel growth mistakes\nHow to plan an upload");
  const [format,setFormat] = useState("mixed");
  const generated=useMemo(()=>makeCalendar({start,weeks,weekly,niche,topics,format}),[start,weeks,weekly,niche,topics,format]);
  const [overrides,setOverrides]=useState<Record<string,Partial<CalendarItem>>>({});
  const key = [start,weeks,weekly,niche,topics,format].join("|");
  const rows = generated.map((r,i)=>({...r,...(overrides[key+"-"+i]??{})}));
  const edit=(i:number,changes:Partial<CalendarItem>)=>setOverrides(prev=>({...prev,[key+"-"+i]:{...prev[key+"-"+i],...changes}}));
  return <div className="space-y-6 p-5 md:p-7">
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <label className={labelClass}>First publish date<input type="date" className={fieldClass} value={start} onChange={e=>setStart(e.target.value)}/></label>
      <label className={labelClass}>Plan duration<select className={fieldClass} value={weeks} onChange={e=>setWeeks(Number(e.target.value))}><option value={4}>4 weeks (~30 days)</option><option value={8}>8 weeks (~60 days)</option><option value={13}>13 weeks (~90 days)</option></select></label>
      <label className={labelClass}>Uploads per week<select className={fieldClass} value={weekly} onChange={e=>setWeekly(Number(e.target.value))}>{[1,2,3,4,5,6,7].map(n=><option key={n} value={n}>{n}</option>)}</select></label>
      <label className={labelClass}>Niche / target audience<input className={fieldClass} maxLength={100} value={niche} onChange={e=>setNiche(e.target.value)}/></label>
      <label className={labelClass}>Format<select className={fieldClass} value={format} onChange={e=>setFormat(e.target.value)}><option value="mixed">Mix of formats</option><option value="long">Long-form</option><option value="shorts">Shorts only</option></select></label>
      <label className={labelClass+" md:col-span-2 lg:col-span-1"}>Ideas (one per line)<textarea className={fieldClass+" min-h-24 resize-y"} value={topics} maxLength={10000} onChange={e=>setTopics(e.target.value)}/></label>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p aria-live="polite" className="text-[14px] font-medium">{rows.length} planned uploads. Edit any title or status below before exporting.</p>
      <button type="button" onClick={()=>downloadCsv("youtube-content-calendar.csv",[["Date","Day","Title","Format","Status"],...rows.map(r=>[r.date,r.day,r.title,r.format,r.stage])])} disabled={!rows.length} className="min-h-11 rounded-full bg-accent px-5 font-semibold text-on-accent disabled:opacity-50">Download editable CSV</button>
    </div>
    {rows.length===0?<p className="rounded-xl bg-surface p-4">Choose a valid starting date.</p>:<div className="max-h-[560px] overflow-auto rounded-xl border border-line" role="region" aria-label="Editable content schedule" tabIndex={0}>
      <table className="w-full min-w-[680px] border-collapse text-left text-[14px]">
        <thead className="sticky top-0 bg-surface"><tr>{["Publish date","Video topic","Format","Status"].map(s=><th key={s} className="border-b border-line px-3 py-3 font-semibold">{s}</th>)}</tr></thead>
        <tbody>{rows.map((row,i)=><tr key={key+"-"+i} className="border-b border-line">
          <td className="whitespace-nowrap px-3 py-3 tabular-nums">{row.date} <span className="text-text-2">({row.day})</span></td>
          <td className="px-3 py-2"><input aria-label={`Video ${i+1} title`} className={fieldClass} value={row.title} maxLength={180} onChange={e=>edit(i,{title:e.target.value})}/></td>
          <td className="px-3 py-2">{row.format}</td>
          <td className="px-3 py-2"><select aria-label={`Video ${i+1} status`} className={fieldClass} value={row.stage} onChange={e=>edit(i,{stage:e.target.value})}><option>Idea</option><option>Research</option><option>Scripting</option><option>Editing</option><option>Scheduled</option><option>Published</option></select></td>
        </tr>)}</tbody>
      </table>
    </div>}
    <p className="text-[14px] text-text-2">This is a scheduling worksheet, not a predictor of views or YouTube recommendations. CSV is generated locally; no content is uploaded to our server.</p>
  </div>;
}

const example=(name:string,price:number):Agency=>({name,monthlyFee:price,videos:4,revisions:2,relevantWork:3,reporting:3,ownership:3,communication:3});
function AgencyComparison() {
  const [agencies,setAgencies]=useState<Agency[]>([example("Agency A",2000),example("Agency B",2800)]);
  const results=useMemo(()=>compareAgencies(agencies),[agencies]);
  const edit=(i:number,field:keyof Agency,value:string)=>{
    setAgencies(prev=>prev.map((a,j)=>j!==i?a:({...a,[field]:field==="name"?value:Math.max(0,Number(value)||0)})));
  };
  const options=[0,1,2,3,4,5];
  return <div className="space-y-6 p-5 md:p-7">
    <p className="text-[14px] leading-relaxed text-text-2">Score each agency from 0 (not demonstrated) to 5 (strong verified evidence). Apply the same brief and criteria to every proposal. All starting values below are illustrative and not real providers.</p>
    <div className="grid gap-4 lg:grid-cols-2">
    {agencies.map((a,i)=><fieldset key={i} className="space-y-3 rounded-xl border border-line p-4">
      <legend className="px-2 font-semibold">Proposal {i+1}</legend>
      <label className={labelClass}>Agency name<input className={fieldClass} maxLength={100} value={a.name} onChange={e=>edit(i,"name",e.target.value)}/></label>
      <div className="grid grid-cols-2 gap-3">
        {([{id:"monthlyFee",label:"Monthly fee ($)",max:1000000},{id:"videos",label:"Videos / month",max:500},{id:"revisions",label:"Revision rounds",max:50}] as const).map(f=><label key={f.id} className={labelClass}>{f.label}<input className={fieldClass} type="number" min={0} max={f.max} value={a[f.id]} onChange={e=>edit(i,f.id,String(Math.min(f.max,Number(e.target.value))))}/></label>)}
      </div>
      {([{id:"relevantWork",label:"Relevant work (30%)"},{id:"reporting",label:"Reporting (20%)"},{id:"ownership",label:"Ownership and exit (25%)"},{id:"communication",label:"Communication (25%)"}] as const).map(f=><label key={f.id} className={labelClass}>{f.label}<select className={fieldClass} value={a[f.id]} onChange={e=>edit(i,f.id,e.target.value)}>{options.map(n=><option key={n} value={n}>{n} / 5</option>)}</select></label>)}
      {agencies.length>2&&<button type="button" className="min-h-11 text-[14px] font-medium text-accent underline" onClick={()=>setAgencies(prev=>prev.filter((_,j)=>j!==i))}>Remove proposal</button>}
    </fieldset>)}
    </div>
    <div className="flex flex-wrap gap-3">
      <button type="button" disabled={agencies.length>=5} className="min-h-11 rounded-full border border-line px-5 font-medium disabled:opacity-40" onClick={()=>setAgencies(prev=>[...prev,example(`Agency ${prev.length+1}`,0)])}>Add agency (max 5)</button>
      <button type="button" className="min-h-11 rounded-full bg-accent px-5 font-semibold text-on-accent" onClick={()=>downloadCsv("youtube-agency-scorecard.csv",[["Agency","Weighted score / 100","Monthly fee USD","Videos / month","Cost / video USD","Revisions"],...results.map(r=>[r.name,r.score,r.monthlyFee,r.videos,r.costPerVideo,r.revisions])])}>Download comparison CSV</button>
    </div>
    <div className="rounded-xl border border-line bg-surface p-5">
      <h3 className="mb-4 text-[20px] font-semibold">Comparison result</h3>
      <ol className="space-y-3">{results.map((r,i)=><li key={i} className="flex flex-wrap justify-between gap-2 border-b border-line pb-3">
        <span className="font-semibold">{i+1}. {r.name}</span>
        <span className="tabular-nums">{r.score}/100 · ${r.monthlyFee.toLocaleString()}/mo{r.costPerVideo!==null?` · ${r.costPerVideo.toLocaleString()}/video`:""}</span>
      </li>)}</ol>
      <p className="mt-4 text-[14px] leading-relaxed text-text-2">A high score means the proposal performed well against your chosen checklist—not that the agency is objectively better or will deliver growth. Confirm references, contract terms and comparable deliverables before signing.</p>
    </div>
  </div>;
}

export function PracticalTool({ slug }: { slug: ToolSlug }) {
  return <section id="calculator" className="scroll-mt-20 overflow-hidden rounded-2xl border border-line bg-raised" aria-label="Interactive free tool">
    {slug==="youtube-script-duration-calculator"?<ScriptDuration/>:slug==="youtube-content-calendar-generator"?<ContentCalendar/>:<AgencyComparison/>}
  </section>;
}
