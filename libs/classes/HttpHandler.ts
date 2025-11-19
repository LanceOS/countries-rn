class HttpHandler {
    constructor() {}

    private async request<TBody = unknown>(
        endpoint: string,
        type: string,
        data?: TBody
    ) {
        try {
            let response;

            if (data) {
                response = await fetch(endpoint, {
                    method: type,
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(data),
                });
            } else {
                response = await fetch(endpoint, {
                    method: type,
                    headers: {
                        "Content-Type": "application/json",
                    },
                });
            }

            if (response.status === 200) {
                return response.json();
            }
            else {
                throw new Error(response.statusText)
            }
        } catch (error: any) {
            return Error(error.message)
        }
    }

    public async get(endpoint: string) {
        return await this.request(endpoint, "get");
    }

    public async put<TBody>(endpoint: string, data: TBody) {
        return await this.request(endpoint, "put", data);
    }

    public async post<TBody>(endpoint: string, data: TBody) {
        return await this.request(endpoint, "post", data);
    }

    public async delete<TBody>(endpoint: string, data: TBody) {
        return await this.request(endpoint, "delete", data);
    }
}

export const httpHandler = new HttpHandler();
