import { C } from "../ui/theme";
import { s } from "../ui/styles";


export function ResultsTable({ incidents }) {
  const lC = { CRITICAL:C.critical, HIGH:C.high, MEDIUM:C.medium, LOW:C.low };
  const sC = { Active:C.accent, Contained:C.yellow, Neutralized:C.green };
  const sI = { Active:"▶", Contained:"⏸", Neutralized:"✓" };

  return (
    <div style={s.panel}>
      <div style={s.pTitle}>INCIDENT RECORDS [{incidents.length}]</div>
      <div style={{ overflowX:"auto" }}>
        <table style={s.table}>
          <thead>
            <tr>{["DESIGNATION","CATEGORY","AI TYPE","THREAT","STATUS","YEAR","CASUALTIES","RISK"]
              .map((h) => <th key={h} style={s.th}>{h}</th>)}</tr>
          </thead>
          <tbody>
            {incidents.length === 0 && (
              <tr>
                <td colSpan={8} style={{ ...s.td, textAlign:"center", color:C.textDim, padding:32 }}>
                No incidents match current filters
                </td>
              </tr>
            )}
            {incidents.map((inc) => (
              <tr key={inc.id}>
                <td style={{ ...s.td, color:C.accent, fontWeight:"bold" }}>{inc.name}</td>
                <td style={s.td}>{inc.category}</td>
                <td style={{ ...s.td, color:C.textDim, fontSize:11 }}>{inc.aiType}</td>
                <td style={s.td}>
                  <span style={{
                    padding:"2px 8px", fontSize:10, letterSpacing:1,
                    color:lC[inc.threatLevel],
                    border:`1px solid ${lC[inc.threatLevel]}55`,
                    background:`${lC[inc.threatLevel]}15`
                  }}>
                    {inc.threatLevel}
                  </span>
                </td>
                <td style={{ ...s.td, color:sC[inc.status], fontSize:11 }}>
                  {sI[inc.status]} {inc.status}
                </td>
                <td style={{ ...s.td, color:C.textDim }}>{inc.year}</td>
                <td style={{ ...s.td, color:inc.casualties > 0 ? C.high : C.textDim }}>
                  {inc.casualties.toLocaleString()}
                </td>
                <td style={{ ...s.td, fontWeight:"bold", color:inc.riskScore>75?C.accent:inc.riskScore>50?C.yellow:C.green }}>
                  {inc.riskScore}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}