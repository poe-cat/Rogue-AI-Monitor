import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { RAW_INCIDENTS } from "../data/incidents";
import { runPipeline } from "../domain/pipeline";
import { Filters } from "../components/Filters";
import { ResultsTable } from "../components/ResultsTable";
import { C } from "../ui/theme";
import { s } from "../ui/styles";


export function Incidents() {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = {
    threatLevel: searchParams.get("threatLevel") || "ALL",
    category:    searchParams.get("category")    || "ALL",
    status:      searchParams.get("status")      || "ALL",
  };

  const sort = {
    field:     searchParams.get("sortField") || "year",
    direction: searchParams.get("sortDir")   || "desc",
  };

  const setFilter = (key, val) =>
    setSearchParams((p) => {
      const n = new URLSearchParams(p);
      n.set(key, val);
      return n;
    });

  const setS = (key, val) => {
    const pk = key === "field" ? "sortField" : "sortDir";
    setSearchParams((p) => {
      const n = new URLSearchParams(p);
      n.set(pk, val);
      return n;
    });
  };

  const processed = useMemo(() => runPipeline(RAW_INCIDENTS, filters, sort), [searchParams]);

  
  return (
    <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
      <div style={{ ...s.panel, borderColor:`${C.accent}33`, fontSize:11, color:C.textDim }}>
        //filtry synchronizowane z url, np.&nbsp;
        <span style={{ color:C.accent }}>?threatLevel=CRITICAL&status=Active</span>
      </div>
      <div style={s.grid2}>
        <Filters filters={filters} onFilterChange={setFilter} sort={sort} onSortChange={setS} />
        <ResultsTable incidents={processed} />
      </div>
    </div>
  );
}