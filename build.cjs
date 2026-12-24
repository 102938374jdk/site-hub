// 用法：node build.cjs　把 sites.js（公開）與 私人完整版/sites.js 套進 template.html
const fs=require('fs'),p=require('path'),t=fs.readFileSync(p.join(__dirname,'template.html'),'utf8');
for(const d of ['.','私人完整版']){const f=p.join(__dirname,d,'sites.js');if(!fs.existsSync(f))continue;const s=fs.readFileSync(f,'utf8');
 const S=new Function(s+';return S')();const ids=S.map(x=>x.i);
 if(new Set(ids).size!==ids.length)throw Error(d+' 圖片代號重複');for(const i of ids)if(!fs.existsSync(p.join(__dirname,d,'img',i+'.jpg')))throw Error('缺圖 '+i);
 fs.writeFileSync(p.join(__dirname,d,'index.html'),t.replace('/*DATA*/',()=>s.trim()));console.log(d,S.length)}
