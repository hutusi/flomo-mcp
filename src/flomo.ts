/**
 * 对接 flomo API 的客户端类
 */

export class FlomoClient {
	private readonly apiUrl: string;

	/**
	 * 构造函数
	 * @param apiUrl - flomo API 的基础 URL
	 */
	constructor({ apiUrl }: { apiUrl: string }) {
		this.apiUrl = apiUrl;
	}

	/**
	 * 写笔记方法
	 * @param content - 笔记内容
	 * @returns 记录API响应内容
	 */
	async writeNote({ content }: { content: string }) {
		try {
			if (!content) {
				throw new Error("Content cannot be empty");
			}

			const req = {
				content
			};

			const resp = await fetch(this.apiUrl, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify(req),
			});

			if (!resp.ok) {
				throw new Error(`Failed to write note: ${resp.statusText}`);
			}	

			return resp.json();
		} catch (error) {
			console.error("Error writing note:", error);
			throw error;
		}
	}

}
