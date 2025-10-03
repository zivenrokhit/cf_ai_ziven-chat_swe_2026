# cf_ai_ziven-chat_swe_2026

A conversational AI chat application powered by Cloudflare Workers AI and Durable Objects, featuring persistent conversation memory using Meta's Llama 3.1 8B Instruct model.
<img width="1270" height="663" alt="Screenshot 2025-10-03 at 17 38 34" src="https://github.com/user-attachments/assets/a62e5870-3bcc-489c-9911-d9b4a81b226b" />

## Live Demo

Visit the application at:
**https://cf_ai_ziven-chat_swe_2026.zivrocks1.workers.dev/**

## Features

- **AI-Powered Conversations**: Uses Cloudflare's Workers AI with the `@cf/meta/llama-3.1-8b-instruct` model
- **Persistent Memory**: Conversation history is stored per user using Durable Objects
- **User Sessions**: Automatic user identification via browser localStorage
- **Real-time Responses**: Fast, edge-computed AI responses with no backend infrastructure to manage
- **Clean UI**: Simple, responsive chat interface with a warm yellow theme

## How It Works

1. **Visit the Application**: Navigate to the deployed URL to access the chat interface
2. **Start Chatting**: Type your message and press Enter or click Send
3. **Conversation Memory**: Your conversation history is automatically saved and recalled in future messages
4. **Unique Sessions**: Each browser generates a unique user ID for personalized conversation tracking

## Architecture

### Frontend (`public/index.html`)

- Clean, minimalist chat interface
- Client-side user ID generation and storage
- Real-time message display with user/assistant distinction

### Worker (`src/index.ts`)

- Handles `/api/chat` POST requests
- Integrates with Cloudflare Workers AI
- Manages conversation context by retrieving and storing memory
- Processes AI responses in multiple formats

### Durable Object (`src/memory_do.ts`)

- `MemoryDO` class maintains conversation history per user
- Stores up to 2000 characters of recent conversation
- Provides `GET /get` and `POST /append` endpoints for memory operations

## Technology Stack

- **Cloudflare Workers**: Serverless compute platform running at the edge
- **Cloudflare Workers AI**: Built-in AI inference with Llama 3.1 8B Instruct
- **Durable Objects**: Consistent, low-latency storage for conversation history
- **TypeScript**: Type-safe development

## Local Development

```bash
# Install dependencies
npm install

# Run locally
npx wrangler dev

# Deploy to Cloudflare
npx wrangler deploy
```

## Configuration

The application is configured via `wrangler.jsonc`:

- Durable Object binding: `MEMORY_DO`
- AI binding: `AI` (using remote Workers AI)
- Static assets served from `./public`

## Use Cases

- Personal AI assistant
- Conversational interfaces
- Context-aware chatbots
- Educational AI demonstrations
- Prototyping AI-powered applications

## License

MIT
