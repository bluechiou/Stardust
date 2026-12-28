const{chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1024,height:1024}});
for(const[f,o]of[['a.svg','a.png'],['c.html','c.png']]){await p.goto('file://'+__dirname+'/'+f);await p.waitForTimeout(500);await p.screenshot({path:__dirname+'/'+o})}await b.close()})()
