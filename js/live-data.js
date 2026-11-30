/* Live refresh layer: bundled dataset remains the offline fallback. */
(() => {
  const KEY='wa_live_country_data_v1', STAMP='wa_live_country_stamp_v1', SIX_HOURS=6*60*60*1000;
  const base=window.WORLD_COUNTRIES||[];
  const by3=new Map(base.map(c=>[c.id,c]));
  const continents={Africa:'Africa',Americas:null,Asia:'Asia',Europe:'Europe',Oceania:'Oceania'};
  function restore(){try{const saved=JSON.parse(localStorage.getItem(KEY)||'{}');Object.entries(saved).forEach(([id,v])=>{if(by3.has(id))Object.assign(by3.get(id),v)});}catch{}}
  function mapRegion(r,sub){if(r==='Americas')return /South America/i.test(sub||'')?'South America':'North America';return continents[r]||null;}
  async function refresh(force=false){
    const stamp=Number(localStorage.getItem(STAMP)||0);
    if(!force && Date.now()-stamp<SIX_HOURS)return {updated:false,cached:true};
    try{
      const res=await fetch('https://restcountries.com/v3.1/all?fields=cca3,cca2,name,flags,capital,population,area,languages,currencies,timezones,idd,latlng,borders,region,subregion',{cache:'no-store'});
      if(!res.ok)throw new Error('HTTP '+res.status);
      const rows=await res.json(), updates={};
      for(const r of rows){const id=r.cca3;if(!id||!by3.has(id))continue;
        const v={population:r.population??null,area:r.area??null,capital:(r.capital||[])[0]||null,flagUrl:r.flags?.png||r.flags?.svg||null,flagAlt:r.flags?.alt||'',liveUpdatedAt:Date.now()};
        const langs=r.languages?Object.keys(r.languages):null;if(langs?.length)v.languages=langs;
        const currencies=r.currencies?Object.keys(r.currencies):null;if(currencies?.length)v.currencies=currencies;
        if(r.timezones?.length)v.timezones=r.timezones;
        if(r.latlng?.length)v.latlng=r.latlng;
        if(r.borders)v.borders=r.borders;
        const call=(r.idd?.root||'')+(r.idd?.suffixes?.length===1?r.idd.suffixes[0]:'');if(call)v.callingCodes=[call.replace('+','')];
        const official=r.name?.official;if(official)v.official=official;
        const continent=mapRegion(r.region,r.subregion);if(continent)v.continent=continent;
        Object.assign(by3.get(id),v);updates[id]=v;
      }
      localStorage.setItem(KEY,JSON.stringify(updates));localStorage.setItem(STAMP,String(Date.now()));
      return {updated:true,count:Object.keys(updates).length,stamp:Date.now()};
    }catch(error){return {updated:false,error:String(error)};}
  }
  restore();
  window.WALive={refresh,stamp:()=>Number(localStorage.getItem(STAMP)||0),age:()=>Date.now()-Number(localStorage.getItem(STAMP)||0)};
})();
