// own test: which of our own protected pages does this CI task get to see?
(async()=>{const e=process.env;console.log('YB CI env',['VERCEL_DEPLOYMENT_URLS','VERCEL_OIDC_PROJECT_URLS'].map(k=>k+'='+(e[k]||'-')).join(' '),'| YB_SECRET length',(e.YB_SECRET||'').length);
const own=((e.VERCEL_DEPLOYMENT_URLS||'').match(/[\w.-]+\.vercel\.app/)||[])[0];
for(const [n,h] of [['own preview',own],['same repository, tagged','yb-a634-move.vercel.app'],['other repository, tagged','yb-a634-pub.vercel.app']]){if(!h){console.log('YB CI',n,'no address');continue}
try{const r=await fetch('https://'+h+'/?r='+Date.now(),{redirect:'manual'});const t=await r.text();console.log('YB CI',n,h,r.status,(t.match(/MARK\[[^\]]*\]/)||t.match(/<h1>[^<]*/)||['no marker'])[0])}catch(x){console.log('YB CI',n,'error',x.message)}}})()
