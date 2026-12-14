// SAMPLE DATA: replace with your full lists, spelled exactly as configured in NPF
export const STATES: Record<string, string[]> = {
  Delhi: ['New Delhi'],
  Rajasthan: ['Jaipur', 'Jodhpur', 'Kota'],
  'Uttar Pradesh': ['Lucknow', 'Noida'],
};
export const DISCIPLINES: Record<string, Record<string, string[]>> = {
  Engineering: { 'School of Engineering': ['B.Tech', 'M.Tech'] },
  Management: { 'School of Business': ['BBA', 'MBA'] },
};
