#!/usr/bin/env node
/**
 * Substack Newsletter Archive Fetcher
 * Fetches all posts from letters.thedankoe.com via internal API
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

const API_BASE = 'https://letters.thedankoe.com/api/v1/archive';
const OUTPUT = path.join(__dirname, '../data/substack-raw.json');

async function fetchPage(offset = 0, limit = 25) {
  return new Promise((resolve, reject) => {
    const url = `${API_BASE}?sort=new&search=&offset=${offset}&limit=${limit}`;
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try { resolve(JSON.parse(data)); }
        catch (e) { reject(e); }
      });
    }).on('error', reject);
  });
}

async function fetchAll() {
  const allPosts = [];
  let offset = 0;
  const limit = 25;

  console.log('🔍 Fetching Substack archive...');

  while (true) {
    const batch = await fetchPage(offset, limit);
    if (!batch || batch.length === 0) break;

    allPosts.push(...batch);
    console.log(`  ✓ Fetched ${batch.length} posts (total: ${allPosts.length})`);

    if (batch.length < limit) break; // last page
    offset += limit;
    await new Promise(r => setTimeout(r, 500)); // rate limit
  }

  const simplified = allPosts.map(p => ({
    id: p.id,
    title: p.title,
    subtitle: p.subtitle || '',
    slug: p.slug,
    url: `https://thedankoe.com/letters/${p.slug}/`,
    date: p.post_date,
    excerpt: p.description || p.subtitle || '',
    type: p.type,
    audience: p.audience
  }));

  fs.writeFileSync(OUTPUT, JSON.stringify(simplified, null, 2));
  console.log(`\n✅ Saved ${simplified.length} posts to ${OUTPUT}`);
}

fetchAll().catch(console.error);
