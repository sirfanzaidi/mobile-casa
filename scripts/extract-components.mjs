#!/usr/bin/env node

import puppeteer from 'puppeteer';
import { writeFile } from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(__dirname, '..');

const TARGET_URL = 'https://www.core-retail.com/portal/';

// Extraction script for detailed component CSS
const extractComponentCSS = `
(function(selector) {
  const el = document.querySelector(selector);
  if (!el) return JSON.stringify({ error: 'Element not found: ' + selector });

  const props = [
    'fontSize','fontWeight','fontFamily','lineHeight','letterSpacing','color',
    'textTransform','textDecoration','backgroundColor','background',
    'padding','paddingTop','paddingRight','paddingBottom','paddingLeft',
    'margin','marginTop','marginRight','marginBottom','marginLeft',
    'width','height','maxWidth','minWidth','maxHeight','minHeight',
    'display','flexDirection','justifyContent','alignItems','gap',
    'gridTemplateColumns','gridTemplateRows',
    'borderRadius','border','borderTop','borderBottom','borderLeft','borderRight',
    'boxShadow','overflow','overflowX','overflowY',
    'position','top','right','bottom','left','zIndex',
    'opacity','transform','transition','cursor',
    'objectFit','objectPosition','mixBlendMode','filter','backdropFilter',
    'whiteSpace','textOverflow','WebkitLineClamp'
  ];

  function extractStyles(element) {
    const cs = getComputedStyle(element);
    const styles = {};
    props.forEach(p => {
      const v = cs[p];
      if (v && v !== 'none' && v !== 'normal' && v !== 'auto' && v !== '0px' && v !== 'rgba(0, 0, 0, 0)')
        styles[p] = v;
    });
    return styles;
  }

  function walk(element, depth) {
    if (depth > 4) return null;
    const children = [...element.children];
    return {
      tag: element.tagName.toLowerCase(),
      classes: element.className?.toString().split(' ').slice(0, 5).join(' '),
      text: element.childNodes.length === 1 && element.childNodes[0].nodeType === 3 ? element.textContent.trim().slice(0, 200) : null,
      styles: extractStyles(element),
      images: element.tagName === 'IMG' ? { src: element.src, alt: element.alt, naturalWidth: element.naturalWidth, naturalHeight: element.naturalHeight } : null,
      childCount: children.length,
      children: children.slice(0, 20).map(c => walk(c, depth + 1)).filter(Boolean)
    };
  }

  return JSON.stringify(walk(el, 0), null, 2);
})
`;

async function main() {
  console.log('Launching browser for detailed component extraction...');
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900 });

    console.log(`Navigating to ${TARGET_URL}...`);
    await page.goto(TARGET_URL, { waitUntil: 'networkidle2', timeout: 60000 });

    // Extract header
    console.log('Extracting header...');
    const headerData = await page.evaluate(`${extractComponentCSS}('header')`);
    await writeFile(
      join(projectRoot, 'docs/research/components/header-extraction.json'),
      headerData
    );

    // Extract carousel section
    console.log('Extracting carousel...');
    const carouselData = await page.evaluate(`${extractComponentCSS}('#cat-l1')`);
    await writeFile(
      join(projectRoot, 'docs/research/components/carousel-extraction.json'),
      carouselData
    );

    // Extract category grid
    console.log('Extracting category grid...');
    const categoryData = await page.evaluate(`${extractComponentCSS}('#cat-l2')`);
    await writeFile(
      join(projectRoot, 'docs/research/components/category-grid-extraction.json'),
      categoryData
    );

    // Extract footer
    console.log('Extracting footer...');
    const footerData = await page.evaluate(`${extractComponentCSS}('#footer-area')`);
    await writeFile(
      join(projectRoot, 'docs/research/components/footer-extraction.json'),
      footerData
    );

    // Extract all text content
    console.log('Extracting text content...');
    const textContent = await page.evaluate(() => {
      return {
        header: {
          logo: document.querySelector('header img')?.alt || 'Core',
          links: [...document.querySelectorAll('header a')].map(a => ({
            text: a.textContent?.trim(),
            href: a.href
          })).filter(l => l.text)
        },
        carousel: {
          banners: [...document.querySelectorAll('#cat-l1 img')].map(img => ({
            alt: img.alt,
            src: img.src
          }))
        },
        categories: {
          title: document.querySelector('#cat-l1 h2, #cat-l1 h3')?.textContent?.trim(),
          tiles: [...document.querySelectorAll('#cat-l2 a')].map(a => ({
            text: a.textContent?.trim(),
            href: a.href,
            image: a.querySelector('img')?.src
          }))
        },
        footer: {
          sections: [...document.querySelectorAll('#footer-area .col-md-3, #footer-area .col-sm-6')].map(col => ({
            title: col.querySelector('h5, h4')?.textContent?.trim(),
            links: [...col.querySelectorAll('a')].map(a => ({
              text: a.textContent?.trim(),
              href: a.href
            }))
          }))
        }
      };
    });

    await writeFile(
      join(projectRoot, 'docs/research/text-content.json'),
      JSON.stringify(textContent, null, 2)
    );

    console.log('✓ Component extraction complete!');

  } catch (error) {
    console.error('Error:', error.message);
    throw error;
  } finally {
    await browser.close();
  }
}

main().catch(console.error);
