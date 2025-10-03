export class MemoryDO implements DurableObject {
	state: DurableObjectState;

	constructor(state: DurableObjectState) {
		this.state = state;
	}

	async fetch(request: Request): Promise<Response> {
		const url = new URL(request.url);

		if (request.method === 'GET' && url.pathname === '/get') {
			const memory = (await this.state.storage.get<string>('memory')) || '';
			return new Response(JSON.stringify({ memory }), {
				headers: { 'Content-Type': 'application/json' },
			});
		}

		if (request.method === 'POST' && url.pathname === '/append') {
			const data = (await request.json()) as { entry?: string };
			const entry = data.entry || '';

			let memory = (await this.state.storage.get<string>('memory')) || '';
			memory += `\n${entry}`;

			const MAX_LENGTH = 2000;
			if (memory.length > MAX_LENGTH) {
				memory = memory.slice(memory.length - MAX_LENGTH);
			}

			await this.state.storage.put('memory', memory);
			return new Response(JSON.stringify({ success: true }), {
				headers: { 'Content-Type': 'application/json' },
			});
		}

		return new Response('Not found', { status: 404 });
	}
}
