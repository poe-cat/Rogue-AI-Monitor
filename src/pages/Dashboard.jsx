import { Filters } from "../components/Filters";
import { Stats } from "../components/Stats";
import { ChartIncidentsByYear } from "../components/ChartIncidentsByYear";
import { ResultsTable } from "../components/ResultsTable";
import { s } from "../ui/styles";
import { usePipeline } from "../hooks/usePipeline";

export function Dashboard() {
  const { filters, sort, processed, stats, setFilter, setS } = usePipeline(
    { threatLevel:"ALL", category:"ALL", status:"ALL" },
    { field:"riskScore", direction:"desc" }
  );

  return (
    <div>
      <Stats stats={stats} />
      <div style={s.grid2}>
        <Filters filters={filters} onFilterChange={setFilter} sort={sort} onSortChange={setS} />
        <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
          <ChartIncidentsByYear incidents={processed} />
          <ResultsTable incidents={processed} />
        </div>
      </div>
    </div>
  );
}