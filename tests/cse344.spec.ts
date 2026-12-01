import { test, expect } from '@playwright/test';

const CURRICULUM_URL =
  'https://mdbf.yeditepe.edu.tr/en/computer-engineering-department/courses';

test('CSE 344 Software Engineering is in the curriculum with 6 ECTS', async ({ page }) => {
  // Step 1: open the curriculum page
  await page.goto(CURRICULUM_URL);

  // Step 2: handle the cookie notice (if one is shown)
  // TODO: add your code here

  // Step 3: find the CSE344 row
  // TODO: add your code here

  // Step 4: verify the course name is "Software Engineering"
  // TODO: add your code here

  // Step 5: verify the ECTS value is 6
  // TODO: add your code here
});
