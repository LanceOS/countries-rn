

class HttpHandler {
    constructor() {}

    private async request<T>(url: string, type: string, data?: T) {
        try {
            const response = await fetch(url, {
                method: type,
                headers: {
                    "Content-Type": "application/json"
                }
            })

            if(response.ok) {
                return response.json()
            }
        }
        catch(error: Error) {
            throw new Error(error.message);
        }
    }


    public async get(url: string) {
        return await this.request(url, "post")
    }

    public async put<T>(url: string, data: T) {
        return await this.request(url, "put", data);
    }

    public async post<T>(url: string, data: T) {
        return await this.request(url, "post", data);
    }

    public async delete<T>(url: string, data: T) {
        return await this.request(url, "delete", data);
    }
}

const httpHandler = new HttpHandler();