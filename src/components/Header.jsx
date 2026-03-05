import { NavLink } from "react-router-dom";
import { C } from "../ui/theme";
import { s } from "../ui/styles";

export function Header() {
  const time = new Date().toISOString().slice(0,19).replace("T"," ");

  return (
    <header style={s.header}>
      <div>
        <span style={s.logo}>ROGUE AI THREAT MONITOR</span>
        <span style={s.logoSub}>Global threat assessment system</span>
      </div>

      <nav style={s.nav}>
        {[{to:"/",label:"DASHBOARD"},{to:"/incidents",label:"INCIDENTS"},{to:"/stats",label:"ANALYTICS"}]
          .map(({to,label}) => (
            <NavLink key={to} to={to} end={to==="/"}>
              {({isActive}) => <span style={s.navLink(isActive)}>{label}</span>}
            </NavLink>
          ))}
      </nav>

      <div style={{ display:"flex", gap:12, alignItems:"center" }}>
        <div style={s.dot} />
        <span style={{ fontSize:12, color:C.textDim, letterSpacing:1 }}>ONLINE {time}</span>
      </div>
    </header>
  );
}