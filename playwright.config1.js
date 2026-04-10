import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  retries:1,
  workers:1,
  timeout: 30000,

expect:{
  timeout: 5000
},
 reporter: 'html',

 projects : [
{
  name : 'Safari Execution',
use: {
    browserName: 'webkit',
    headless: true,
    screenshot : 'of',
    trace: 'retain-on-failure'   

  }
},
{
  name : 'Chromium',
use: {
    browserName: 'chromium',
    headless: false,
    screenshot : 'on',
    video :'retain-on-failure',
    ignoreHTTPSErrors:true,
    permissions:['geolocation'],
    trace: 'retain-on-failure',
    ///viewport : {width:720,height:720}
    //...devices['iPhone 15 Pro']
  }
}
 ]
});

 