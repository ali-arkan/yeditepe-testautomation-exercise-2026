# Exercise: verify a course in the Yeditepe CSE curriculum

A Playwright exercise from the Test Automation Engineering seminar (Yeditepe University, CSE 492).

Write a test that opens the Computer Engineering curriculum page and verifies the
**CSE 344 Software Engineering** row.

**Target URL:** `https://mdbf.yeditepe.edu.tr/en/computer-engineering-department/courses`

## Test steps

| Step | Action |
|------|--------|
| 1 | Open the curriculum page |
| 2 | Handle the cookie notice if one is shown |
| 3 | Find the CSE344 row |
| 4 | Verify the course name is "Software Engineering" |
| 5 | Verify the ECTS value is 6 |

## Expected results

- [ ] The page loads
- [ ] The CSE344 row is visible
- [ ] The course name is "Software Engineering"
- [ ] The ECTS value is 6

## What the page looks like

- The page writes the course name in capitals (`SOFTWARE ENGINEERING`) and the ECTS value as `6.00`.
- There is no cookie notice at the moment, so step 2 may need no code.
- The site is behind bot protection. Keep the test on this one page: clicking a row to open
  the course page usually shows a "Verify you are human" check instead.

## Getting started

You need Node.js 18 or newer.

```bash
npm install
npx playwright install chromium
```

Open `tests/cse344.spec.ts` and replace each `TODO` with your code.

## Running the test

```bash
npm test              # headless
npm run test:headed   # with the browser visible
npm run test:debug    # step through with the Playwright inspector
npm run report        # open the HTML report of the last run
```

## Bonus

- [ ] In the same row, verify the language of instruction (English) and the type of course (Compulsory)
- [ ] Do the same checks for CSE 492 Engineering Project (10 ECTS)
- [ ] Change an expected value so the test fails, then read the report and the trace
- [ ] Add a GitHub Actions workflow that runs your tests on every push

## Helpful links

- [Demo project from the seminar: a worked example with unit, API and UI tests](https://github.com/ali-arkan/yeditepe-testautomation-demo-2026)
- [Playwright: writing tests](https://playwright.dev/docs/writing-tests)
- [Playwright: locators](https://playwright.dev/docs/locators)
- [Playwright: assertions](https://playwright.dev/docs/test-assertions)

---

Instructor: Ali Arkan
