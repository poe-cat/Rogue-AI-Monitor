import { Routes, Route } from "react-router-dom";
import { Dashboard } from "../pages/Dashboard";
import { Incidents } from "../pages/Incidents";
import { StatsPage } from "../pages/StatsPage";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/"          element={<Dashboard />} />
      <Route path="/incidents" element={<Incidents />} />
      <Route path="/stats"     element={<StatsPage />} />
    </Routes>
  );
}