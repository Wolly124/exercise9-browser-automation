# Exercise 9: Browser Automation with GitHub and Playwright

**BDES 4702 — Trends in Digital Experience Design**
**George Brown Polytechnic — Fall 2026**

## Overview

This project demonstrates browser automation and automated testing using Playwright. The test script navigates to multiple pages on HTMLCATS (htmlcats.com) and captures screenshots across different device viewports (desktop, tablet, and mobile), as well as extracts text content from each page.

## Setup

1. Clone this repository
2. 2. Run `npm install`
   3. 3. Run `npx playwright install` and `npx playwright install-deps`
     
      4. ## Running the Tests
     
      5. ```bash
         npm test
         ```

         ## Test Details

         ### Capture Screenshots (main.spec.ts)

         - Navigates to three HTMLCATS pages: home, terms, and privacy
         - - Captures full-page screenshots at three viewport sizes:
           -   - Desktop: 1920 x 1080
               -   - Tablet: 768 x 1024
                   -   - Mobile: 375 x 812
                    
                       - ### Extract Text
                    
                       - - Extracts all visible text content from each page
                         - - Saves the extracted text as .txt files in the screenshots/ directory
                          
                           - ## Expected Output Files
                          
                           - - home_desktop_1920x1080.png
                             - - home_tablet_768x1024.png
                               - - home_mobile_375x812.png
                                 - - terms_desktop_1920x1080.png
                                   - - terms_tablet_768x1024.png
                                     - - terms_mobile_375x812.png
                                       - - privacy_desktop_1920x1080.png
                                         - - privacy_tablet_768x1024.png
                                           - - privacy_mobile_375x812.png
# Exercise 9: Browser Automation with GitHub and Playwright

**BDES 4702 — Trends in Digital Experience Design**
**George Brown Polytechnic — Fall 2026**

## Overview

This project demonstrates browser automation and automated testing using Playwright. The test script navigates to multiple pages on HTMLCATS (htmlcats.com) and captures screenshots across different device viewports (desktop, tablet, and mobile), as well as extracts text content from each page.

## Setup

1. Clone this repository
2. Run `npm install`
3. Run `npx playwright install` and `npx playwright install-deps`

## Running the Tests

```bash
npm test
```

## Test Details

### Capture Screenshots (main.spec.ts)

- Navigates to three HTMLCATS pages: home, terms, and privacy
- Captures full-page screenshots at three viewport sizes:
  - Desktop: 1920 x 1080
  - Tablet: 768 x 1024
  - Mobile: 375 x 812

### Extract Text

- Extracts all visible text content from each page
- Saves the extracted text as .txt files in the screenshots/ directory

## Expected Output Files

- home_desktop_1920x1080.png
- home_tablet_768x1024.png
- home_mobile_375x812.png
- terms_desktop_1920x1080.png
- terms_tablet_768x1024.png
- terms_mobile_375x812.png
- privacy_desktop_1920x1080.png
- privacy_tablet_768x1024.png
- privacy_mobile_375x812.png
- home.txt, terms.txt, privacy.txt                                            - - home.txt, terms.txt, privacy.txt
