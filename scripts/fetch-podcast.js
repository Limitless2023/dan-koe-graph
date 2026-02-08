#!/usr/bin/env node
/**
 * Podcast RSS Fetcher
 * Fetches all episodes from The Koe Cast via Anchor RSS feed
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

const RSS_URL = 'https://anchor.fm/s/560a5ae0/podcast/rss';
const OUTPUT = path.join(__dirname, '../data/podcast-raw.json');

function parseRSS(xml) {
  const items = [];
  const itemRegex = /<item>([\s\S]*?)<\/item>/g;
  let match;

  while ((match = itemRegex.exec(xml)) !== null) {
    const item = match[1];
    const title = (item.match(/<title><!\[CDATA\[(.*?)\]\]><\/title>/) || [])[1] || '';
    const link = (item.match(/<link>(.*?)<\/link>/) || [])[1] || '';
    const pubDate = (item.match(/<pubDate>(.*?)<\/pubDate>/) || [])[1] || '';
    const desc = (item.match(/<description><!\[CDATA\[(.*?)\]\]><\/description>/) || [])[1] || '';
    const guid = (item.match(/<guid[^>]*>(.*?)<\/guid>/) || [])[1] || '';

    items.push({ title, link, pubDate, description: desc.replace(/<[^>]+>/g, '').substring(0, 300), guid });
  }

  return items;
}

async function fetch() {
  return new Promise((resolve, reject) => {
    console.log('🔍 Fetching Podcast RSS...');
    https.get(RSS_URL, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

async function main() {
  const xml = await fetch();
  const episodes = parseRSS(xml);

  const simplified = episodes.map((ep, i) => ({
    id: `pod-${i + 1}`,
    title: ep.title,
    url: ep.link,
    date: new Date(ep.pubDate).toISOString().split('T')[0],
    excerpt: ep.description,
    guid: ep.guid
  }));

  fs.writeFileSync(OUTPUT, JSON.stringify(simplified, null, 2));
  console.log(`✅ Saved ${simplified.length} episodes to ${OUTPUT}`);
}

main().catch(console.error);
