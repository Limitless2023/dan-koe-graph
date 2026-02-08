#!/usr/bin/env node
/**
 * YouTube RSS Fetcher
 * Fetches recent 15 videos from @dankoe channel via RSS (limited, no API key needed)
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

const CHANNEL_ID = 'UCVrrE8suWjoanzXRT9s9qLw'; // @dankoe
const RSS_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`;
const OUTPUT = path.join(__dirname, '../data/youtube-raw.json');

function parseYouTubeRSS(xml) {
  const entries = [];
  const entryRegex = /<entry>([\s\S]*?)<\/entry>/g;
  let match;

  while ((match = entryRegex.exec(xml)) !== null) {
    const entry = match[1];
    const videoId = (entry.match(/<yt:videoId>(.*?)<\/yt:videoId>/) || [])[1] || '';
    const title = (entry.match(/<title>(.*?)<\/title>/) || [])[1] || '';
    const published = (entry.match(/<published>(.*?)<\/published>/) || [])[1] || '';
    const desc = (entry.match(/<media:description>(.*?)<\/media:description>/) || [])[1] || '';

    if (videoId) {
      entries.push({
        videoId,
        title: title.replace(/&amp;/g, '&').replace(/&quot;/g, '"'),
        url: `https://youtube.com/watch?v=${videoId}`,
        date: published.split('T')[0],
        description: desc.substring(0, 300)
      });
    }
  }

  return entries;
}

async function fetch() {
  return new Promise((resolve, reject) => {
    console.log('🔍 Fetching YouTube RSS (limited to ~15 recent videos)...');
    https.get(RSS_URL, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

async function main() {
  const xml = await fetch();
  const videos = parseYouTubeRSS(xml);

  const simplified = videos.map((v, i) => ({
    id: `yt-${i + 1}`,
    title: v.title,
    url: v.url,
    date: v.date,
    excerpt: v.description,
    videoId: v.videoId
  }));

  fs.writeFileSync(OUTPUT, JSON.stringify(simplified, null, 2));
  console.log(`✅ Saved ${simplified.length} videos to ${OUTPUT}`);
}

main().catch(console.error);
