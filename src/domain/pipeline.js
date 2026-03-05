
export const calculateRiskScore = (incident) => {
  const levelMap  = { LOW:1, MEDIUM:2, HIGH:3, CRITICAL:4 };
  const statusMap = { Neutralized:0.5, Contained:0.75, Active:1.5 };
  const base          = (levelMap[incident.threatLevel] || 1) * 25;
  const casualtyBonus = Math.min(incident.casualties / 100, 20);
  const statusMod     = statusMap[incident.status] || 1;
  return Math.round(base * statusMod + casualtyBonus);
};

export const mapWithRiskScore = (incidents) =>
  incidents.map((inc) => ({ ...inc, riskScore: calculateRiskScore(inc) }));


export const filterByThreatLevel = (level) => (incidents) =>
  level === "ALL" ? incidents : incidents.filter((i) => i.threatLevel === level);


export const filterByCategory = (category) => (incidents) =>
  category === "ALL" ? incidents : incidents.filter((i) => i.category === category);


export const filterByStatus = (status) => (incidents) =>
  status === "ALL" ? incidents : incidents.filter((i) => i.status === status);

export const sortByField = (field, direction) => (incidents) =>
  [...incidents].sort((a, b) => {
    const [aV, bV] = [a[field], b[field]];
    if (typeof aV === "string") return direction === "asc" ? aV.localeCompare(bV) : bV.localeCompare(aV);
    return direction === "asc" ? aV - bV : bV - aV;
  });


export const aggregateStats = (incidents) => ({
  total:           incidents.length,
  active:          incidents.filter((i) => i.status === "Active").length,
  critical:        incidents.filter((i) => i.threatLevel === "CRITICAL").length,
  totalCasualties: incidents.reduce((sum, i) => sum + i.casualties, 0),
  avgRiskScore:    incidents.length
    ? Math.round(incidents.reduce((sum, i) => sum + (i.riskScore || 0), 0) / incidents.length)
    : 0,
});

export const compose = (...fns) => (data) => fns.reduceRight((v, f) => f(v), data);

export const runPipeline = (incidents, filters, sort) =>
  compose(
    sortByField(sort.field, sort.direction),
    filterByStatus(filters.status),
    filterByCategory(filters.category),
    filterByThreatLevel(filters.threatLevel),
    mapWithRiskScore
  )(incidents);