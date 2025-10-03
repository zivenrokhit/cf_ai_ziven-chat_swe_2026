1.

Here is the context for an assignment I am working on:
Optional Assignment Instructions: We plan to fast track review of candidates who complete an assignment to build a type of AI-powered application on Cloudflare. An AI-powered application should include the following components:
LLM (recommend using Llama 3.3 on Workers AI), or an external LLM of your choice
Workflow / coordination (recommend using Workflows, Workers or Durable Objects)
User input via chat or voice (recommend using Pages or Realtime)
Memory or state
Find additional documentation here.

IMPORTANT NOTE:
To be considered, your repository name must be prefixed with cf*ai*, must include a README.md file with project documentation and clear running instructions to try out components (either locally or via deployed link). AI-assisted coding is encouraged, but you must include AI prompts used in PROMPTS.md.

My goal is to create an agent powered by llama llm that users can interact with via a text input.

2.  Write me a bare bones wrangler.jsonc according to the most recent cloudflare ai documentation

3.  Make my index.ts typesafe to remove all the TypeScript errors

4.  How can I see which llm models I have access to under the cloudflare free tier

5.  Is the following error caused by not having access to the model in my cloudflare account

[wrangler:error] InferenceUpstreamError: Error: internal error; reference = 2qqa6l0t834epnhdip2f0cjj at async Object.fetch (file:///opt/homebrew/lib/node_modules/wrangler/node_modules/miniflare/dist/src/workers/core/entry.worker.js:4481:22) at async Object.fetch (file:///opt/homebrew/lib/node_modules/wrangler/node_modules/miniflare/src/workers/core/entry.worker.ts:442:19) at Ai.\_parseError (cloudflare-internal:ai-api:224:20) at async Ai.run (cloudflare-internal:ai-api:190:19) at async Object.fetch (file:///Users/zivenrokhit/Desktop/cf_app/cf_ai_ziven-chat_swe_2026/cool-smoke-d34a/src/index.ts:35:19) at async jsonError (file:///opt/homebrew/lib/node_modules/wrangler/templates/middleware/middleware-miniflare3-json-error.ts:22:10) at async drainB

6.  Edit the index.html to follow an orange colour scheme similar to cloudflare's. Make the ui feel modern and enable clicking enter to send instead of just onclick
