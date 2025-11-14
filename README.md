[![code style](https://antfu.me/badge-code-style.svg)](https://github.com/antfu/eslint-config)

# alter-aeon-data

To install dependencies:

```bash
bun install
```

To run:

```bash
bun run index.ts
```

## Plan

In the ./data dir there are two large json files which represent cleaned/pruned scraps of the alter aeon webpage and wiki.
The two files share the same structure - an array holding JS Objects like these:

```typescript
export interface PageScrapeResult {
  // The URL Of the page that was scraped.
  url: URL;
  // The Name (Title) of the page
  title: string;
  // A rough markdown representation of the page's content.
  content: string;
}
```

The individual PageScrapeResults should be mapped into a string with this rough format:
`${page.title} ${page.content}`
They're then all shoved into an array which is fed to the embedding model.

ChromaDB docs has good info on approaches:

## TODO

- Process data and output to embeddable format.
  - Original Work: Together AI RAG tutorial on Colab: https://colab.research.google.com/drive/1VyFn8bNGjw7wmz0Rl9JgGjTfRMNo5po3
- Add vector store (ChromaDB) with local docker hosting instance. OpenAI and Anthropic are both natively supported.
  - https://docs.trychroma.com/guides/deploy/docker?lang=typescript#run-chroma-in-a-docker-container
  - Instructions: https://docs.trychroma.com/guides/deploy/docker
- Start with LM Studio Locally, then add support for providers and and other tools.
  - LM Studio is using:
    - Embedding: text-embedding-qwen3-embedding-8b
    - General: openai/gpt-oss-20b
