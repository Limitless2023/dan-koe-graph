# Dan Koe Knowledge Map

Interactive knowledge graph visualizing Dan Koe's content and ideas across Newsletter, YouTube, and Podcast.

## Live Demo

🔗 **[View Live Demo](https://limitless2023.github.io/dan-koe-graph/)**

## Features

- **Dual View System**
  - **Graph View**: Force-directed concept network with topic clustering
  - **Timeline View**: Chronological swim lanes across 7 topic categories

- **Interactive Exploration**
  - 30 core concepts mapped to 31+ real content items
  - Click concepts to see related content
  - Hover for tooltips and relationship highlighting
  - Drag, zoom, and pan in both views

- **Smart Filtering**
  - Topic pills (Philosophy, Business, Writing, AI & Tech, etc.)
  - Source pills (Newsletter, YouTube, Podcast, Twitter/X)
  - Real-time search across concepts and content

- **Theme Support**
  - Dark mode (cosmic space aesthetic)
  - Light mode (clean minimal design)
  - Toggle with sun icon in header

## Tech Stack

- **Zero Dependencies** (except D3.js v7 via CDN)
- Single HTML file — no build step required
- Vanilla JavaScript + CSS Variables
- D3.js for force simulation and timeline rendering

## Data Sources

- **Newsletter**: 23 real posts from [letters.thedankoe.com](https://letters.thedankoe.com) (via Substack API)
- **YouTube**: Curated videos from [@dankoe](https://youtube.com/@dankoe)
- **Podcast**: Episodes from [The Koe Cast](https://open.spotify.com/show/3lZRG3LCFZxKkQVSsCwoyN)

## Local Usage

```bash
# Clone the repository
git clone https://github.com/Limitless2023/dan-koe-graph.git
cd dan-koe-graph

# Open in browser (no server needed)
open index.html
```

## Architecture

```
dan-koe-graph/
├── index.html        # Complete single-file app
├── scripts/          # Data collection scripts
│   ├── fetch-substack.js
│   ├── fetch-podcast.js
│   ├── fetch-youtube.js
│   └── process-data.js
├── data/             # Raw and processed data (gitignored)
├── CLAUDE.md         # Architecture documentation
└── README.md
```

## Data Model

Three-layer ontology:

```
Topics (7 theme galaxies)
  └── Concepts (30 core ideas)
        └── Items (31 content pieces)
ConceptLinks (37 relationship edges)
```

## Concepts Mapped

Philosophy: Entropy, Consciousness, Perspective, Meaning Crisis
Self-Development: Focus, Energy, Human 3.0, Ego Development
Business: One-Person Business, Value Creation, Synthesizer, Personal Brand
Writing: Writing = Thinking, Content Repurposing, Authentic Content
Lifestyle: 4-Hour Workday, Lifestyle Design, Attention Management
AI & Tech: AI as Tool, Future of Work, Future-Proof Skills
Spirituality: Trans-rational, Wake/Clean/Grow

## Credits

Built with Claude Code by Anthropic.

Content by [Dan Koe](https://thedankoe.com).

## License

MIT License - Free to use and modify.
