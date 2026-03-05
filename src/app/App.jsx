import { BrowserRouter as Router } from "react-router-dom";
import { globalStyle, s } from "../ui/styles";
import { C } from "../ui/theme";
import { Header } from "../components/Header";
import { AppRoutes } from "./routes";

export default function App() {
  return (
    <Router>
      <style>{globalStyle}</style>

      <div style={s.layout}>
        <Header />

        <main style={s.main}>
          <AppRoutes />
        </main>

        <footer style={{ borderTop:`1px solid ${C.border}`, padding:"8px 24px", display:"flex", justifyContent:"space-between" }}>
          <span style={{ fontSize:10, color:C.textDim }}>© poe-cat</span>
        </footer>
      </div>
    </Router>
  );
}