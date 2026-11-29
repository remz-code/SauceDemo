// @ts-check
import { defineConfig, devices } from '@playwright/test';


export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: true,
  
  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,
  
  workers: process.env.CI ? 1 : undefined,
  
  reporter: 'html',
  
  use: {
  
    trace: 'on-first-retry',
    //storageState:'playwright/auth.json'
  },

  

  /* Configure projects for major browsers */
  projects: [
     {
            name: 'setup',
            testMatch: /auth\.setup\.js/
        },

    {
            name: 'chromium',
            use: {
                ...devices['Desktop Chrome'],
                storageState: './playwright/auth.json'
            },
            dependencies: ['setup']
        },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] ,
      storageState: './playwright/auth.json'
            },
            dependencies: ['setup']
    },

    /*{
      name: 'webkit',
      use: { ...devices['Desktop Safari'] ,
        storageState: './playwright/auth.json'
            },
            dependencies: ['setup'],
    },*/

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  
});

