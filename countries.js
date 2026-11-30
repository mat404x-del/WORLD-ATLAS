/* Fully offline country data. Data is bundled in countries-data.js. */
const CountryData = (() => {
  const all = window.WORLD_COUNTRIES || [];
  const getAll = () => all;
  const getOne = (code) => all.find(c => c.id.toLowerCase() === String(code).toLowerCase() || c.code.toLowerCase() === String(code).toLowerCase()) || null;
  const formatNumber = (value, locale='en-US') => value == null || !Number.isFinite(Number(value)) || Number(value)===0 ? (value===0 ? new Intl.NumberFormat(locale).format(0) : '—') : new Intl.NumberFormat(locale,{maximumFractionDigits:0}).format(value);
  const flag = c => c.flag || '🏳️';
  const nativeName = c => c.nativeName || c.name || '—';
  return {getAll,getOne,formatNumber,flag,nativeName};
})();
