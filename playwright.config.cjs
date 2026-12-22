const {defineConfig}=require("@playwright/test");
module.exports=defineConfig({
 testDir:"./tests/browser",use:{baseURL:"http://127.0.0.1:8766",headless:true},
 webServer:{command:"node scripts/serve.cjs",url:"http://127.0.0.1:8766/",reuseExistingServer:false,timeout:15000},
 projects:[{name:"desktop",use:{viewport:{width:1280,height:800}}},{name:"mobile",use:{viewport:{width:390,height:844},isMobile:true,hasTouch:true}}]
});
