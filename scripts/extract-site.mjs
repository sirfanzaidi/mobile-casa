#!/usr/bin/env node

import puppeteer from 'puppeteer';
import { writeFile, mkdir } from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(__dirname, '..');

const TARGET_URL = 'https://www.core-retail.com/portal/';

async function main() {
  console.log('Launching browser...');
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  try {
    const page = await browser.newPage();

    // Desktop screenshot
    console.log(`Navigating to ${TARGET_URL}...`);
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto(TARGET_URL, { waitUntil: 'networkidle2', timeout: 60000 });

    console.log('Taking desktop screenshot...');
    await page.screenshot({
      path: join(projectRoot, 'docs/design-references/desktop-full.png'),
      fullPage: true
    });

    // Mobile screenshot
    console.log('Taking mobile screenshot...');
    await page.setViewport({ width: 390, height: 844 });
    await page.screenshot({
      path: join(projectRoot, 'docs/design-references/mobile-full.png'),
      fullPage: true
    });

    // Extract page structure
    console.log('Extracting page structure...');
    await page.setViewport({ width: 1440, height: 900 });

    const pageData = await page.evaluate(() => {
      // Get all sections
      const sections = [];
      const mainContent = document.body;

      function getSelector(el) {
        if (el.id) return `#${el.id}`;
        if (el.className && typeof el.className === 'string') {
          const classes = el.className.split(' ').filter(c => c.trim());
          if (classes.length > 0) return `.${classes[0]}`;
        }
        return el.tagName.toLowerCase();
      }

      // Find major sections
      const sectionElements = [
        ...document.querySelectorAll('header, nav, main, section, article, aside, footer'),
        ...document.querySelectorAll('[class*="section"], [class*="container"]')
      ];

      sectionElements.forEach((el, idx) => {
        const rect = el.getBoundingClientRect();
        if (rect.height > 50) {
          sections.push({
            index: idx,
            tag: el.tagName.toLowerCase(),
            selector: getSelector(el),
            className: el.className,
            id: el.id,
            height: rect.height,
            text: el.textContent?.slice(0, 100).trim()
          });
        }
      });

      return {
        title: document.title,
        url: window.location.href,
        sections: sections.slice(0, 20)
      };
    });

    await writeFile(
      join(projectRoot, 'docs/research/page-structure.json'),
      JSON.stringify(pageData, null, 2)
    );

    console.log('✓ Screenshots saved to docs/design-references/');
    console.log('✓ Page structure saved to docs/research/page-structure.json');
    console.log(`✓ Found ${pageData.sections.length} major sections`);

  } catch (error) {
    console.error('Error:', error.message);
    throw error;
  } finally {
    await browser.close();
  }
}

main().catch(console.error);
