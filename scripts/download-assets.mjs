#!/usr/bin/env node

import { writeFile, mkdir, readFile } from 'fs/promises';
import { join, dirname, basename } from 'path';
import { fileURLToPath } from 'url';
import https from 'https';
import http from 'http';
import { createWriteStream } from 'fs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(__dirname, '..');

// Read extracted data
const extractedData = JSON.parse(
  await readFile(join(projectRoot, 'docs/research/extracted-data.json'), 'utf-8')
);

async function downloadFile(url, filepath) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;

    mkdir(dirname(filepath), { recursive: true }).then(() => {
      const file = createWriteStream(filepath);

      protocol.get(url, (response) => {
        if (response.statusCode === 302 || response.statusCode === 301) {
          file.close();
          downloadFile(response.headers.location, filepath).then(resolve).catch(reject);
          return;
        }

        if (response.statusCode !== 200) {
          file.close();
          reject(new Error(`Failed to download ${url}: ${response.statusCode}`));
          return;
        }

        response.pipe(file);
        file.on('finish', () => {
          file.close();
          resolve();
        });
      }).on('error', (err) => {
        file.close();
        reject(err);
      });
    }).catch(reject);
  });
}

async function downloadWithRetry(url, filepath, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      await downloadFile(url, filepath);
      return true;
    } catch (error) {
      if (i === retries - 1) {
        console.error(`Failed to download ${url}: ${error.message}`);
        return false;
      }
      await new Promise(r => setTimeout(r, 1000));
    }
  }
}

async function main() {
  console.log('Downloading assets...');

  const downloads = [];
  const downloaded = new Set();

  // Download images
  for (const img of extractedData.images) {
    if (!img.src || downloaded.has(img.src)) continue;
    if (img.src.includes('loader2.gif')) continue; // Skip loader

    downloaded.add(img.src);

    const filename = basename(new URL(img.src).pathname);
    const filepath = join(projectRoot, 'public/images', filename);

    downloads.push({
      url: img.src,
      path: filepath,
      type: 'image'
    });
  }

  // Download favicons
  for (const favicon of extractedData.favicons) {
    if (!favicon.href || downloaded.has(favicon.href)) continue;

    downloaded.add(favicon.href);

    const filename = basename(new URL(favicon.href).pathname);
    const filepath = join(projectRoot, 'public/seo', filename);

    downloads.push({
      url: favicon.href,
      path: filepath,
      type: 'favicon'
    });
  }

  console.log(`Found ${downloads.length} assets to download`);

  // Download in batches of 4
  const batchSize = 4;
  let completed = 0;

  for (let i = 0; i < downloads.length; i += batchSize) {
    const batch = downloads.slice(i, i + batchSize);

    await Promise.all(
      batch.map(async ({ url, path }) => {
        const success = await downloadWithRetry(url, path);
        if (success) {
          completed++;
          console.log(`[${completed}/${downloads.length}] Downloaded: ${basename(path)}`);
        }
      })
    );
  }

  console.log(`✓ Downloaded ${completed}/${downloads.length} assets`);
}

main().catch(console.error);
