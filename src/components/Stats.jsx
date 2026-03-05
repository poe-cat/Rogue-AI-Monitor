import { C } from "../ui/theme";
import { s } from "../ui/styles";

export function Stats({ stats }) {
  const cards = [
    { 
      label:"TOTAL INCIDENTS", 
      val:stats.total,                            
      color:C.blue 
    },
    { 
      label:"ACTIVE THREATS",  
      val:stats.active,                           
      color:C.accent 
    },
    { 
      label:"CRITICAL LEVEL",  
      val:stats.critical,                         
      color:C.critical 
    },
    { 
      label:"CASUALTIES",      
      val:stats.totalCasualties.toLocaleString(), 
      color:C.high 
    },
    { 
      label:"AVG RISK SCORE",  
      val:stats.avgRiskScore,                     
      color:C.yellow 
    },
  ];

  return (
    <div style={s.statsRow}>
      {cards.map((c) => (
        <div key={c.label} style={{ ...s.statCard, borderColor:`${c.color}44` }}>
          <div style={{ ...s.statVal, color:c.color }}>{c.val}</div>
          <div style={s.statLabel}>{c.label}</div>
        </div>
      ))}
    </div>
  );
}