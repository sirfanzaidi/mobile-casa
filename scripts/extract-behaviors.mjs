#!/usr/bin/env node

import puppeteer from 'puppeteer';
import { writeFile } from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import https from 'https';
import http from 'http';
import fs from 'fs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(__dirname, '..');

const TARGET_URL = 'https://www.core-retail.com/portal/';

async function downloadFile(url, filepath) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    const file = fs.createWriteStream(filepath);

    protocol.get(url, (response) => {
      if (response.statusCode === 302 || response.statusCode === 301) {
        downloadFile(response.headers.location, filepath).then(resolve).catch(reject);
        return;
      }

      response.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(filepath, () => {});
      reject(err);
    });
  });
}

async function main() {
  console.log('Launching browser...');
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900 });

    console.log(`Navigating to ${TARGET_URL}...`);
    await page.goto(TARGET_URL, { waitUntil: 'networkidle2', timeout: 60000 });

    // Interaction sweep - scroll behavior
    console.log('Performing scroll sweep...');
    const scrollBehaviors = await page.evaluate(async () => {
      const behaviors = [];

      // Check header at scroll position 0
      const header = document.querySelector('header') || document.querySelector('.header') || document.querySelector('[class*="header"]');
      if (header) {
        const initialStyles = {
          backgroundColor: getComputedStyle(header).backgroundColor,
          boxShadow: getComputedStyle(header).boxShadow,
          position: getComputedStyle(header).position,
          height: header.getBoundingClientRect().height
        };

        behaviors.push({
          element: 'header',
          scrollPosition: 0,
          styles: initialStyles
        });
      }

      // Scroll down
      window.scrollTo(0, 500);
      await new Promise(r => setTimeout(r, 500));

      if (header) {
        const scrolledStyles = {
          backgroundColor: getComputedStyle(header).backgroundColor,
          boxShadow: getComputedStyle(header).boxShadow,
          position: getComputedStyle(header).position,
          height: header.getBoundingClientRect().height
        };

        behaviors.push({
          element: 'header',
          scrollPosition: 500,
          styles: scrolledStyles
        });
      }

      // Check for carousel
      const carousel = document.querySelector('.carousel');
      if (carousel) {
        behaviors.push({
          element: 'carousel',
          type: 'auto-play',
          found: true
        });
      }

      return behaviors;
    });

    // Click sweep - find interactive elements
    console.log('Performing click sweep...');
    const interactiveElements = await page.evaluate(() => {
      const elements = [];

      // Find all buttons
      document.querySelectorAll('button, [role="button"], .btn').forEach(el => {
        elements.push({
          type: 'button',
          text: el.textContent?.trim().slice(0, 50),
          className: el.className
        });
      });

      // Find all links
      document.querySelectorAll('a[href]').forEach((el, idx) => {
        if (idx < 20) {
          elements.push({
            type: 'link',
            text: el.textContent?.trim().slice(0, 50),
            href: el.href
          });
        }
      });

      return elements;
    });

    // Hover sweep
    console.log('Performing hover sweep...');
    const hoverStates = await page.evaluate(() => {
      const states = [];

      // Check category tiles
      const tiles = document.querySelectorAll('a[href*="category"], .category-tile, [class*="tile"]');
      tiles.forEach((tile, idx) => {
        if (idx < 5) {
          const cs = getComputedStyle(tile);
          states.push({
            element: `tile-${idx}`,
            selector: tile.className || tile.tagName,
            defaultStyles: {
              transform: cs.transform,
              boxShadow: cs.boxShadow,
              opacity: cs.opacity,
              transition: cs.transition
            }
          });
        }
      });

      return states;
    });

    // Responsive sweep
    console.log('Performing responsive sweep...');
    const responsiveData = {};

    for (const width of [1440, 768, 390]) {
      await page.setViewport({ width, height: 900 });
      await new Promise(r => setTimeout(r, 500));

      const layoutData = await page.evaluate(() => {
        const container = document.querySelector('.container') || document.querySelector('main');
        const sections = document.querySelectorAll('section');

        return {
          containerWidth: container?.getBoundingClientRect().width,
          sectionCount: sections.length,
          gridColumns: getComputedStyle(document.querySelector('#cat-l1 .row') || document.body).gridTemplateColumns
        };
      });

      responsiveData[`${width}px`] = layoutData;
    }

    // Compile behaviors
    const behaviorsData = {
      url: TARGET_URL,
      timestamp: new Date().toISOString(),
      scrollBehaviors,
      interactiveElements,
      hoverStates,
      responsiveData
    };

    await writeFile(
      join(projectRoot, 'docs/research/BEHAVIORS.md'),
      `# Interaction Behaviors

## Scroll Behaviors
${JSON.stringify(scrollBehaviors, null, 2)}

## Interactive Elements
${JSON.stringify(interactiveElements, null, 2)}

## Hover States
${JSON.stringify(hoverStates, null, 2)}

## Responsive Breakpoints
${JSON.stringify(responsiveData, null, 2)}
`
    );

    console.log('✓ Interaction sweep complete!');
    console.log(`  - ${scrollBehaviors.length} scroll behaviors`);
    console.log(`  - ${interactiveElements.length} interactive elements`);
    console.log(`  - ${hoverStates.length} hover states`);

  } catch (error) {
    console.error('Error:', error.message);
    throw error;
  } finally {
    await browser.close();
  }
}

main().catch(console.error);
