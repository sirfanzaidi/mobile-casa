#!/usr/bin/env node

import puppeteer from 'puppeteer';
import { writeFile } from 'fs/promises';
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
    await page.setViewport({ width: 1440, height: 900 });

    console.log(`Navigating to ${TARGET_URL}...`);
    await page.goto(TARGET_URL, { waitUntil: 'networkidle2', timeout: 60000 });

    // Extract fonts
    console.log('Extracting fonts...');
    const fonts = await page.evaluate(() => {
      const fontFamilies = new Set();
      const elements = document.querySelectorAll('*');
      for (let i = 0; i < Math.min(elements.length, 200); i++) {
        const family = getComputedStyle(elements[i]).fontFamily;
        if (family) fontFamilies.add(family);
      }

      const linkTags = [...document.querySelectorAll('link[rel*="stylesheet"]')]
        .map(l => l.href)
        .filter(h => h.includes('fonts.googleapis.com') || h.includes('font'));

      return {
        families: [...fontFamilies],
        links: linkTags
      };
    });

    // Extract colors
    console.log('Extracting colors...');
    const colors = await page.evaluate(() => {
      const colorSet = new Set();
      const elements = document.querySelectorAll('*');

      for (let i = 0; i < Math.min(elements.length, 300); i++) {
        const cs = getComputedStyle(elements[i]);
        if (cs.color && cs.color !== 'rgba(0, 0, 0, 0)') colorSet.add(cs.color);
        if (cs.backgroundColor && cs.backgroundColor !== 'rgba(0, 0, 0, 0)') colorSet.add(cs.backgroundColor);
        if (cs.borderColor && cs.borderColor !== 'rgba(0, 0, 0, 0)') colorSet.add(cs.borderColor);
      }

      return [...colorSet].slice(0, 50);
    });

    // Extract all images
    console.log('Extracting images...');
    const images = await page.evaluate(() => {
      return [...document.querySelectorAll('img')].map(img => ({
        src: img.src || img.currentSrc,
        alt: img.alt,
        width: img.naturalWidth,
        height: img.naturalHeight,
        parentClasses: img.parentElement?.className,
        position: getComputedStyle(img).position,
        zIndex: getComputedStyle(img).zIndex
      }));
    });

    // Extract background images
    console.log('Extracting background images...');
    const backgroundImages = await page.evaluate(() => {
      return [...document.querySelectorAll('*')]
        .filter(el => {
          const bg = getComputedStyle(el).backgroundImage;
          return bg && bg !== 'none' && bg.includes('url(');
        })
        .map(el => ({
          url: getComputedStyle(el).backgroundImage,
          element: el.tagName + (el.className ? '.' + el.className.split(' ')[0] : ''),
          selector: el.id ? `#${el.id}` : (el.className ? `.${el.className.split(' ')[0]}` : el.tagName.toLowerCase())
        }));
    });

    // Extract SVGs
    console.log('Extracting SVGs...');
    const svgs = await page.evaluate(() => {
      return [...document.querySelectorAll('svg')].slice(0, 30).map((svg, idx) => ({
        index: idx,
        outerHTML: svg.outerHTML,
        viewBox: svg.getAttribute('viewBox'),
        width: svg.getAttribute('width'),
        height: svg.getAttribute('height'),
        parentClasses: svg.parentElement?.className
      }));
    });

    // Extract favicons
    console.log('Extracting favicons...');
    const favicons = await page.evaluate(() => {
      return [...document.querySelectorAll('link[rel*="icon"]')].map(l => ({
        href: l.href,
        sizes: l.sizes?.toString(),
        type: l.type
      }));
    });

    // Extract detailed section info
    console.log('Extracting section details...');
    const sections = await page.evaluate(() => {
      const sectionSelectors = ['#cat-l1', '#cat-l2', 'section', '#footer-area'];

      return sectionSelectors.map(selector => {
        const el = document.querySelector(selector);
        if (!el) return null;

        const cs = getComputedStyle(el);
        const rect = el.getBoundingClientRect();

        return {
          selector,
          tag: el.tagName.toLowerCase(),
          id: el.id,
          className: el.className,
          text: el.textContent?.slice(0, 200).trim(),
          styles: {
            backgroundColor: cs.backgroundColor,
            color: cs.color,
            padding: cs.padding,
            margin: cs.margin,
            display: cs.display,
            position: cs.position,
            height: rect.height
          },
          childCount: el.children.length
        };
      }).filter(Boolean);
    });

    // Compile all data
    const extractedData = {
      url: TARGET_URL,
      timestamp: new Date().toISOString(),
      fonts,
      colors,
      images,
      backgroundImages,
      svgs,
      favicons,
      sections
    };

    await writeFile(
      join(projectRoot, 'docs/research/extracted-data.json'),
      JSON.stringify(extractedData, null, 2)
    );

    console.log('✓ Extraction complete!');
    console.log(`  - ${fonts.families.length} font families`);
    console.log(`  - ${colors.length} unique colors`);
    console.log(`  - ${images.length} images`);
    console.log(`  - ${backgroundImages.length} background images`);
    console.log(`  - ${svgs.length} SVG elements`);
    console.log(`  - ${sections.length} sections analyzed`);

  } catch (error) {
    console.error('Error:', error.message);
    throw error;
  } finally {
    await browser.close();
  }
}

main().catch(console.error);
