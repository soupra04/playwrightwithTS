import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  // retries: process.env.CI ? 2 : 0,
  // reporter: [ ['html',{open: 'always','outputFolder' : 'html-report'}] ],
//  // reporter: [['html', { open: 'always', 'outputFolder': 'html-report' }],
//                           ['list'],
//                           ['line'],
//                           ['dot']
//   ],
// //reporter: [['html', { open: 'always', 'outputFolder': 'html-report' }],
                        
//   ],

reporter: [["line"], ["allure-playwright"]],

//reporter: 'list',
  workers: 1,
  //retry locally
  retries: 1,

  use: {
    headless: false,
    //trace: 'on',
    screenshot: 'only-on-failure',
    //video: 'on',
  },


  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },
    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
  ],
});
