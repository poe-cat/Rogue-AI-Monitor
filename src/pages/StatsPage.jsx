import { useMemo } from "react";
import {
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  Legend,
} from "recharts";

import { RAW_INCIDENTS } from "../data/incidents";
import { aggregateStats, runPipeline } from "../domain/pipeline";
import { Stats } from "../components/Stats";
import { C, ttp } from "../ui/theme";
import { s } from "../ui/styles";


export function StatsPage() {
  const processed = useMemo(
    () => runPipeline(RAW_INCIDENTS, { threatLevel:"ALL", category:"ALL", status:"ALL" }, { field:"year", direction:"asc" }),
    []
  );
  const stats = useMemo(() => aggregateStats(processed), [processed]);


  const byYear = useMemo(() => {
    const map = processed.reduce((acc, inc) => {
      if (!acc[inc.year]) acc[inc.year] = { year:inc.year, casualties:0 };
      acc[inc.year].casualties += inc.casualties;
      return acc;
    }, {});
    
    return Object.values(map).sort((a,b) => a.year - b.year);
  }, [processed]);


  const byCat = useMemo(() => {
    const map = processed.reduce((acc, inc) => {
      if (!acc[inc.category]) acc[inc.category] = { category:inc.category, count:0, riskSum:0 };
      acc[inc.category].count   += 1;
      acc[inc.category].riskSum += inc.riskScore || 0;
      return acc;
    }, {});
    
    return Object.values(map).map((d) => ({ ...d, avgRisk: Math.round(d.riskSum / d.count) }));
  }, [processed]);


  return (
    <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
      <Stats stats={stats} />
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
        <div style={s.panel}>
          <div style={s.pTitle}>CASUALTIES TREND</div>
          <div style={s.chartWrap}>

            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={byYear} margin={{ top:4, right:8, left:-20, bottom:0 }}>
                <CartesianGrid strokeDasharray="2 4" stroke={C.border} />
                <XAxis dataKey="year" tick={{ fill:C.textDim, fontSize:11 }} axisLine={{ stroke:C.border }} />
                <YAxis tick={{ fill:C.textDim, fontSize:11 }} axisLine={{ stroke:C.border }} />
                <Tooltip contentStyle={ttp} labelStyle={{ color:C.accent }} />
                <Line type="monotone" dataKey="casualties" stroke={C.accent} strokeWidth={2} dot={{ fill:C.accent, r:4 }} name="Casualties" />
              </LineChart>
            </ResponsiveContainer>

          </div>
        </div>

        <div style={s.panel}>
          <div style={s.pTitle}>RISK BY CATEGORY</div>
          <div style={s.chartWrap}>
            
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={byCat} margin={{ top:4, right:8, left:-20, bottom:0 }}>
                <CartesianGrid strokeDasharray="2 4" stroke={C.border} />
                <XAxis dataKey="category" tick={{ fill:C.textDim, fontSize:11 }} axisLine={{ stroke:C.border }} />
                <YAxis tick={{ fill:C.textDim, fontSize:11 }} axisLine={{ stroke:C.border }} />
                <Tooltip contentStyle={ttp} labelStyle={{ color:C.accent }} cursor={{ fill: "rgba(255,255,255,0.04)" }} />
                <Legend wrapperStyle={{ fontSize:11, color:C.textDim }} />
                <Bar dataKey="count"   fill={C.blue}   name="Incidents" radius={[2,2,0,0]} />
                <Bar dataKey="avgRisk" fill={C.yellow} name="Avg Risk"  radius={[2,2,0,0]} />
              </BarChart>
            </ResponsiveContainer>

          </div>
        </div>
      </div>
    </div>
  );
}