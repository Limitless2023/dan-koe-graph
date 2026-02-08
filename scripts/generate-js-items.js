#!/usr/bin/env node
/**
 * Generate JS items array for index.html from processed data
 */

const fs = require('fs');
const path = require('path');

const processed = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/processed-items.json')));

// Convert to compact single-line JS object format
const jsItems = processed.items.map(item => {
  const conceptIds = JSON.stringify(item.conceptIds);
  return `    { id: '${item.id}', title: ${JSON.stringify(item.title)}, date: '${item.date}', source: '${item.source}', url: ${JSON.stringify(item.url)}, conceptIds: ${conceptIds}, primaryTopicId: '${item.primaryTopicId}', excerpt: ${JSON.stringify(item.excerpt)} }`;
});

const output = `  items: [\n${jsItems.join(',\n')}\n  ]`;

console.log(output);
