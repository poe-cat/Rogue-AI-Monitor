import { useMemo } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import { C, ttp } from "../ui/theme";
import { s } from "../ui/styles";


export function ChartIncidentsByYear({ incidents }) {
  const byYear = useMemo(() => {
    const map = incidents.reduce((acc, inc) => {
      if (!acc[inc.year]) acc[inc.year] = { year:inc.year, incidents:0, riskSum:0 };
      acc[inc.year].incidents += 1;
      acc[inc.year].riskSum   += inc.riskScore || 0;
      return acc;
    }, {});
    return Object.values(map)
      .map((d) => ({ ...d, avgRisk: Math.round(d.riskSum / d.incidents) }))
      .sort((a,b) => a.year - b.year);
  }, [incidents]);


  return (
    <div style={s.panel}>
      <div style={s.pTitle}>INCIDENTS & AVERAGE RISK SCORE BY YEAR</div>
      <div style={s.chartWrap}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={byYear} margin={{ top:4, right:8, left:-20, bottom:0 }}>
            <CartesianGrid strokeDasharray="2 4" stroke={C.border} />
            <XAxis dataKey="year" tick={{ fill:C.textDim, fontSize:11 }} axisLine={{ stroke:C.border }} />
            <YAxis tick={{ fill:C.textDim, fontSize:11 }} axisLine={{ stroke:C.border }} />
            <Tooltip contentStyle={ttp} labelStyle={{ color:C.accent }} itemStyle={{ color:C.text }} cursor={{ fill: "rgba(255,255,255,0.04)" }}/>
            <Legend wrapperStyle={{ fontSize:11, color:C.textDim }} />
            <Bar dataKey="incidents" fill={C.accent} name="Incidents" radius={[2,2,0,0]} />
            <Bar dataKey="avgRisk"   fill={C.blue}   name="Average risk score" radius={[2,2,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}