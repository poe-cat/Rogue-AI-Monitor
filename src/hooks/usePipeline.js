import { useEffect, useMemo, useState } from "react";
import { RAW_INCIDENTS } from "../data/incidents";
import { aggregateStats, runPipeline } from "../domain/pipeline";

export function usePipeline(initFilters, initSort) {
  const [filters, setFilters] = useState(initFilters);
  const [sort,    setSort]    = useState(initSort);

  useEffect(() => {
    console.log("Parametry zaktualizowane →", { filters, sort });
  }, [filters, sort]);

  const processed = useMemo(() => runPipeline(RAW_INCIDENTS, filters, sort), [filters, sort]);
  const stats     = useMemo(() => aggregateStats(processed), [processed]);
  const setFilter = (key, val) => setFilters((f) => ({ ...f, [key]: val }));
  const setS      = (key, val) => setSort((s) => ({ ...s, [key]: val }));

  return { filters, sort, processed, stats, setFilter, setS };
}