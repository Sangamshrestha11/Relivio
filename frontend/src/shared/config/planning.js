// Planning assumptions used for the demand estimates on the dashboard.
// Water and blankets follow the figures in the project documentation.
// Food (rations) and medicine (kits) are placeholders until those units are agreed.
export const PLANNING_DAYS = 3

export const planning = [
  { resource: 'Water', unit: 'L', perPerson: 15, daily: true },
  { resource: 'Food', unit: 'rations', perPerson: 2, daily: true },
  { resource: 'Medicine', unit: 'kits', perPerson: 0.025, daily: false },
  { resource: 'Blankets', unit: 'pcs', perPerson: 1, daily: false },
]

export const estimateDemand = (population, { perPerson, daily }) =>
  Math.ceil(population * perPerson * (daily ? PLANNING_DAYS : 1))
