import fs from 'node:fs'; const e=process.env; const t=fs.readFileSync('TEXT.txt','utf8').trim();
console.log(`YB BUILD ${process.cwd()} TEXT[${t}] env=${e.VERCEL_ENV} target=${e.VERCEL_TARGET_ENV} ref=${e.VERCEL_GIT_COMMIT_REF} region=${e.VERCEL_REGION} node=${process.version} public=${e.VERCEL_PUBLIC||'-'} cache=${fs.existsSync('node_modules/.yb')}`);
fs.mkdirSync('node_modules',{recursive:true}); fs.writeFileSync('node_modules/.yb','x'); fs.mkdirSync('public',{recursive:true}); fs.writeFileSync('public/index.html','<h1>'+t+'</h1>');
if (t.startsWith('FAIL')) { console.error('Error: '+(e.YB_ERR||fs.readFileSync('ERR.txt','utf8'))); process.exit(1) }
