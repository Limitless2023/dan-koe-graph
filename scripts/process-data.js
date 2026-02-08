#!/usr/bin/env node
/**
 * Data Processing Pipeline
 * 1. Load real Substack data
 * 2. Keep curated YouTube/Podcast seed data
 * 3. Extract concepts and generate conceptIds based on title/excerpt
 * 4. Output final data structure for index.html
 */

const fs = require('fs');
const path = require('path');

// Load raw Substack data
const substackRaw = JSON.parse(fs.readFileSync(path.join(__dirname, '../data/substack-raw.json')));

// Concept mapping rules (keyword → conceptId)
const CONCEPT_RULES = {
  'entropy': ['entropy', 'psychic entropy', 'disorder', 'chaos'],
  'psychic-entropy': ['psychic entropy', 'mental disorder', 'consciousness chaos'],
  'meaning-crisis': ['meaning crisis', 'meaningless', 'purpose crisis'],
  'consciousness': ['consciousness', 'awareness', 'conscious'],
  'perspective': ['perspective', 'viewpoint', 'lens', 'intellectual signature'],
  'focus': ['focus', 'attention', 'concentration'],
  'energy': ['energy', 'mental energy'],
  'self-exp': ['experiment', 'self-experiment', 'direct experience'],
  'human-3': ['human 3.0', 'synthesist', 'individualist', 'conformist'],
  'ego-dev': ['ego development', 'ego growth', 'reality alignment'],
  'anti-vision': ['anti-vision', "don't want", 'negative vision'],
  'one-person-biz': ['one-person business', 'solo business', 'solopreneur'],
  'value-creation': ['value creation', 'create value', 'reverse entropy'],
  'mental-monet': ['mental monetization', 'monetize knowledge', 'productize mind'],
  'personal-brand': ['personal brand', 'brand', 'trust mechanism'],
  'synthesizer': ['synthesizer', 'dj of ideas', 'curious', 'multi-interest', 'multiple interests'],
  'digital-lev': ['digital leverage', 'internet leverage', 'scale'],
  'productize': ['productize yourself', 'become the product'],
  'writing-think': ['writing', 'write', 'thinking', 'long form', 'essays'],
  'content-repurp': ['content repurposing', 'repurpose', 'distribute'],
  'authentic': ['authentic', 'authenticity', 'personality-driven'],
  'two-hour-writer': ['2 hour writer', 'writing system'],
  'four-hour-day': ['4-hour', '4 hour', 'workday'],
  'lifestyle-des': ['lifestyle design', 'design your life'],
  'attention': ['attention management', 'attention'],
  'future-work': ['future of work', 'work is meaningless', 'ai jobs'],
  'ai-tool': ['ai', 'artificial intelligence', 'leverage ai'],
  'future-skills': ['future-proof skills', 'future skills', 'meta-skill'],
  'trans-rational': ['trans-rational', 'spirituality', 'atheist'],
  'wake-clean-grow': ['wake clean grow', 'ken wilber', 'development']
};

// Assign primary topic based on keywords
const TOPIC_RULES = {
  'philosophy': ['meaning', 'consciousness', 'entropy', 'perspective', 'think'],
  'self-dev': ['focus', 'energy', 'human 3.0', 'ego', 'anti-vision', 'development'],
  'business': ['business', 'value creation', 'monetize', 'brand', 'leverage', 'product'],
  'writing': ['writing', 'write', 'content', 'essay', 'newsletter'],
  'lifestyle': ['lifestyle', 'workday', 'attention', 'design your life'],
  'ai-tech': ['ai', 'future of work', 'technology', 'future-proof'],
  'spirituality': ['spiritual', 'atheist', 'trans-rational', 'wilber']
};

function extractConcepts(text) {
  const lower = text.toLowerCase();
  const conceptIds = [];

  for (const [conceptId, keywords] of Object.entries(CONCEPT_RULES)) {
    if (keywords.some(kw => lower.includes(kw))) {
      conceptIds.push(conceptId);
    }
  }

  return conceptIds.length > 0 ? conceptIds.slice(0, 5) : ['perspective']; // default fallback
}

function assignTopic(text) {
  const lower = text.toLowerCase();

  for (const [topicId, keywords] of Object.entries(TOPIC_RULES)) {
    if (keywords.some(kw => lower.includes(kw))) {
      return topicId;
    }
  }

  return 'philosophy'; // default
}

// Process Newsletter items
const newsletterItems = substackRaw.map((post, i) => {
  const searchText = `${post.title} ${post.subtitle} ${post.excerpt}`;
  const conceptIds = extractConcepts(searchText);
  const primaryTopicId = assignTopic(searchText);

  return {
    id: `nl-${String(i + 1).padStart(2, '0')}`,
    title: post.title,
    date: post.date.split('T')[0],
    source: 'newsletter',
    url: post.url,
    conceptIds,
    primaryTopicId,
    excerpt: post.excerpt || post.subtitle
  };
});

// Curated YouTube/Podcast data (keep the best ones from seed data)
const curatedOther = [
  { id: 'yt-01', title: 'How Smart Creators Will Grow An Audience From Zero', date: '2025-02-10', source: 'youtube', url: 'https://youtube.com/@dankoe', conceptIds: ['personal-brand','content-repurp','digital-lev'], primaryTopicId: 'business', excerpt: 'The step-by-step process for building a personal brand from nothing in the creator economy.' },
  { id: 'yt-02', title: 'How To Start A One-Person Business With AI', date: '2025-05-01', source: 'youtube', url: 'https://youtube.com/@dankoe', conceptIds: ['one-person-biz','ai-tool','digital-lev'], primaryTopicId: 'business', excerpt: 'Using AI to accelerate every pillar of the one-person business model.' },
  { id: 'yt-03', title: 'How To Learn Anything 10x Faster With AI', date: '2025-06-15', source: 'youtube', url: 'https://youtube.com/@dankoe', conceptIds: ['ai-tool','self-exp','future-skills'], primaryTopicId: 'ai-tech', excerpt: 'The meta-skill of learning itself becomes the most valuable asset in an AI-powered world.' },
  { id: 'yt-04', title: 'The 2 Hour Writer — Write Less, Earn More', date: '2025-05-20', source: 'youtube', url: 'https://youtube.com/@dankoe', conceptIds: ['two-hour-writer','content-repurp','writing-think'], primaryTopicId: 'writing', excerpt: 'The system behind writing one newsletter and distributing it everywhere in under 10 minutes.' },

  { id: 'pod-01', title: 'The Most Important Skill To Learn In The Next 10 Years', date: '2025-12-20', source: 'podcast', url: 'https://open.spotify.com/show/3lZRG3LCFZxKkQVSsCwoyN', conceptIds: ['future-skills','ai-tool','writing-think'], primaryTopicId: 'ai-tech', excerpt: 'Writing is the foundation of all media. The skill that compounds across every platform.' },
  { id: 'pod-02', title: 'If I Built An Audience From Zero In 2026', date: '2026-01-20', source: 'podcast', url: 'https://open.spotify.com/show/3lZRG3LCFZxKkQVSsCwoyN', conceptIds: ['personal-brand','content-repurp','digital-lev'], primaryTopicId: 'business', excerpt: 'Start with Twitter, write daily, build the newsletter, repurpose across all platforms.' },
  { id: 'pod-03', title: 'How To Design Your Life For Peak Creativity', date: '2025-10-20', source: 'podcast', url: 'https://open.spotify.com/show/3lZRG3LCFZxKkQVSsCwoyN', conceptIds: ['lifestyle-des','energy','self-exp'], primaryTopicId: 'lifestyle', excerpt: 'Lifestyle design is not copying someone else — it is collecting and discarding perspectives.' },
  { id: 'pod-04', title: 'Spiral Dynamics — The Hidden Pattern of Human Development', date: '2025-08-10', source: 'podcast', url: 'https://open.spotify.com/show/3lZRG3LCFZxKkQVSsCwoyN', conceptIds: ['wake-clean-grow','human-3','ego-dev'], primaryTopicId: 'spirituality', excerpt: 'Human value systems evolve through predictable stages in an upward spiral of consciousness.' }
];

const allItems = [...newsletterItems, ...curatedOther];

// Output summary
console.log('\n📊 Data Processing Summary');
console.log(`  Newsletter (real): ${newsletterItems.length}`);
console.log(`  YouTube (curated): ${curatedOther.filter(x => x.source === 'youtube').length}`);
console.log(`  Podcast (curated): ${curatedOther.filter(x => x.source === 'podcast').length}`);
console.log(`  Total items: ${allItems.length}`);

// Save processed data
const output = {
  items: allItems,
  stats: {
    newsletter: newsletterItems.length,
    youtube: curatedOther.filter(x => x.source === 'youtube').length,
    podcast: curatedOther.filter(x => x.source === 'podcast').length,
    total: allItems.length
  }
};

fs.writeFileSync(
  path.join(__dirname, '../data/processed-items.json'),
  JSON.stringify(output, null, 2)
);

console.log(`\n✅ Processed data saved to data/processed-items.json`);
