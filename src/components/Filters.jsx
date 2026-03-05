import { s } from "../ui/styles";
import { C } from "../ui/theme";

export function Filters({ filters, onFilterChange, sort, onSortChange }) {
  const o = {
    levels:["ALL","CRITICAL","HIGH","MEDIUM","LOW"],
    cats:  ["ALL","Military","Economic","Social","Critical"],
    stats: ["ALL","Active","Contained","Neutralized"],
    fields:["riskScore","year","casualties","name"],
  };

  const Row = ({ label, k, opts, isSort }) => (
    <div style={s.fg}>
      <span style={s.fl}>{label}</span>
      <select
        style={s.sel}
        value={isSort ? sort[k] : filters[k]}
        onChange={(e) => isSort ? onSortChange(k, e.target.value) : onFilterChange(k, e.target.value)}
      >
        {opts.map((v) => <option key={v}>{v}</option>)}
      </select>
    </div>
  );

  return (
    <div style={{...s.panel, background: C.filtersPanel }}>
      <div style={s.pTitle}>FILTERS</div>
      <Row label="THREAT LEVEL" k="threatLevel" opts={o.levels} />
      <Row label="CATEGORY"     k="category"    opts={o.cats} />
      <Row label="STATUS"       k="status"      opts={o.stats} />
      <div style={s.pTitle}>SORT</div>
      <Row label="FIELD"     k="field"     opts={o.fields} isSort />
      <Row label="DIRECTION" k="direction" opts={["desc","asc"]} isSort />
    </div>
  );
}