import { C } from "./theme";

export const globalStyle = `
  * { box-sizing:border-box; margin:0; padding:0; }
  body { background:${C.bg}; color:${C.text}; font-family:'Inter','Segoe UI',sans-serif; font-size: 16px; line-height: 1.55; }
  ::-webkit-scrollbar { width:4px; }
  ::-webkit-scrollbar-thumb { background:${C.accentDim}; }
  a { text-decoration:none; }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
  tr:hover td { background: rgba(255,68,68,0.06); }
`;

export const s = {
  layout:    { display:"flex", flexDirection:"column", minHeight:"100vh" },
  header:    { background:C.panel, borderBottom:`1px solid ${C.accent}`, padding:"0 24px", display:"flex", alignItems:"center", justifyContent:"space-between", height:56, position:"sticky", top:0, zIndex:100 },
  logo:      { color:C.accent, fontSize:18, fontWeight:"bold", letterSpacing:3 },
  logoSub:   { color:C.textDim, fontSize:12, display:"block", letterSpacing:2 },
  nav:       { display:"flex", gap:4 },
  navLink:   (a) => ({ padding:"6px 16px", border:`1px solid ${a?C.accent:C.border}`, color:a?C.accent:C.textDim, background:a?`${C.accent}11`:"transparent", fontSize:13, letterSpacing:1.5, cursor:"pointer" }),
  main:      { flex:1, padding:24 },
  grid2:     { display:"grid", gridTemplateColumns:"280px 1fr", gap:16 },
  panel:     { background:C.panel, border:`1px solid ${C.border}`, padding:16 },
  pTitle:    { color:C.accent, fontSize:14, letterSpacing:3, marginBottom:16, borderBottom:`1px solid ${C.border}`, paddingBottom:8 },
  statsRow:  { display:"grid", gridTemplateColumns:"repeat(5,1fr)", gap:12, marginBottom:16 },
  statCard:  { background:C.panel, border:`1px solid ${C.border}`, padding:"12px 16px", textAlign:"center" },
  statVal:   { fontSize:30, fontWeight:"bold" },
  statLabel: { fontSize:11, color:C.textDim, letterSpacing:2, marginTop:4 },
  table:     { width:"100%", borderCollapse:"collapse", fontSize:14 },
  th:        { background:`${C.accent}15`, color:C.accent, padding:"8px 12px", textAlign:"left", fontSize:12, letterSpacing:1.5, borderBottom:`1px solid ${C.border}` },
  td:        { padding:"8px 12px", borderBottom:`1px solid ${C.border}22`, color:C.text },
  fg:        { marginBottom:16 },
  fl:        { fontSize:12, color:C.textDim, letterSpacing:1.5, marginBottom:6, display:"block" },
  sel:       { width:"100%", background:C.bg, border:`1px solid ${C.border}`, color:C.text, padding:"6px 10px", fontSize:13, fontFamily:"inherit", outline:"none", cursor:"pointer" },
  chartWrap: { height:260, marginTop:8 },
  dot:       { width:8, height:8, borderRadius:"50%", background:C.green, animation:"pulse 2s infinite" },
};