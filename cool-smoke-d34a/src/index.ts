import { MemoryDO } from './memory_do';

export interface Env {
	MEMORY_DO: DurableObjectNamespace;
	AI: Ai;
}

export default {
	async fetch(request: Request, env: Env, ctx: ExecutionContext) {
		const url = new URL(request.url);

		if (request.method === 'POST' && url.pathname === '/api/chat') {
			const body = (await request.json()) as { userId?: string; message?: string };
			const { userId, message } = body;

			if (!userId || !message) {
				return new Response('Missing userId or message', { status: 400 });
			}

			const id = env.MEMORY_DO.idFromName(userId);
			const obj = env.MEMORY_DO.get(id);

			const memoryResp = await obj.fetch('http://memory/get', { method: 'GET' });
			const memoryData: any = await memoryResp.json();
			const memory = memoryData.memory || '';

			// Build conversation history as an array
			const messages = [
				{ role: 'system', content: 'You are a helpful assistant.' + (memory ? `\n\nConversation history:\n${memory}` : '') },
				{ role: 'user', content: message },
			];

			try {
				const aiResp = await env.AI.run('@cf/meta/llama-3.1-8b-instruct', {
					messages,
					stream: false,
				});

				console.log('AI Response:', JSON.stringify(aiResp, null, 2));

				// Handle different response formats
				let reply = 'No reply';

				if (typeof aiResp === 'object' && aiResp !== null) {
					// Format 1: { response: "text" }
					if ('response' in aiResp && typeof aiResp.response === 'string') {
						reply = aiResp.response;
					}
					// Format 2: { output: [{ content: [{ text: "..." }] }] }
					else if ('output' in aiResp && Array.isArray(aiResp.output)) {
						const content = aiResp.output[0]?.content;
						if (Array.isArray(content) && content[0]?.text) {
							reply = content[0].text;
						}
					}
					// Format 3: Direct text in result
					else if ('result' in aiResp && typeof aiResp.result === 'string') {
						reply = aiResp.result;
					}
				}

				// Store conversation in memory
				await obj.fetch('http://memory/append', {
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify({ entry: `User: ${message}\nAssistant: ${reply}` }),
				});

				return new Response(JSON.stringify({ reply }), {
					headers: { 'Content-Type': 'application/json' },
				});
			} catch (err: any) {
				console.error('AI Error:', err);

				const errorDetails = {
					error: 'AI service error',
					message: err.message || String(err),
					reference: err.reference || 'unknown',
					timestamp: new Date().toISOString(),
				};

				return new Response(JSON.stringify(errorDetails), {
					status: 500,
					headers: { 'Content-Type': 'application/json' },
				});
			}
		}

		if (request.method === 'GET') {
			return new Response('Cloudflare AI Worker is running!');
		}

		return new Response('Not found', { status: 404 });
	},
};

export { MemoryDO } from './memory_do';
