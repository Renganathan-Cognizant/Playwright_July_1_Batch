// CSV Data-Driven Test
// npm i csv-parse
import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';

// ----------------------------------------------------------
// 1. Type definition — reflects exact CSV column headers
// ----------------------------------------------------------
interface FormData {
    ID: string;
    Firstname: string;
    Lastname: string;
}

// ----------------------------------------------------------
// 2. Reusable helper to load & parse CSV
// ----------------------------------------------------------
function loadCSV<T>(relativePath: string): T[] {
    const filePath = path.resolve(process.cwd(), relativePath);

    if (!fs.existsSync(filePath)) {
        throw new Error(`CSV file not found at: ${filePath}`);
    }

    return parse(fs.readFileSync(filePath, 'utf-8'), {
        columns: true,
        skip_empty_lines: true,
        trim: true,         // removes accidental whitespace from values
        delimiter: ',',
    }) as T[];
}

// ----------------------------------------------------------
// 3. Load data once — outside test blocks (runs at collection time)
// ----------------------------------------------------------
const testData = loadCSV<FormData>('TestData/csvfile.csv');

// ----------------------------------------------------------
// 4. Data-driven tests — one test per CSV row
// ----------------------------------------------------------
test.describe('Practice Form - CSV Data Driven', () => {

    for (const row of testData) {
        test(`Fill form - Row ${row.ID}: ${row.Firstname} ${row.Lastname}`, async ({ page }) => {

            await page.goto('https://demoqa.com/automation-practice-form');
            await page.waitForLoadState('domcontentloaded');

            await page.getByPlaceholder('First Name').fill(row.Firstname);
            await page.getByPlaceholder('Last Name').fill(row.Lastname);

            // Assertions
            await expect(page.getByPlaceholder('First Name')).toHaveValue(row.Firstname);
            await expect(page.getByPlaceholder('Last Name')).toHaveValue(row.Lastname);

            console.log(`✅ Row ${row.ID} - Filled: ${row.Firstname} ${row.Lastname}`);
        });
    }

});

