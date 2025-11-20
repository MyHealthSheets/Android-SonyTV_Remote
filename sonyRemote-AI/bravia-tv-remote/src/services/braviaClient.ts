import axios from 'axios';

export class BraviaClient {
    private baseUrl: string;
    private authToken: string | null;

    constructor(baseUrl: string) {
        this.baseUrl = baseUrl;
        this.authToken = null;
    }

    public setAuthToken(token: string) {
        this.authToken = token;
    }

    private async makeRequest(endpoint: string, method: 'GET' | 'POST' = 'GET', data?: any) {
        if (!this.authToken) {
            throw new Error('Authentication token is not set.');
        }

        const url = `${this.baseUrl}${endpoint}`;
        const headers = {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${this.authToken}`,
        };

        try {
            const response = await axios({
                url,
                method,
                headers,
                data,
            });
            return response.data;
        } catch (error) {
            throw new Error(`Error making request: ${error.message}`);
        }
    }

    public async getStatus() {
        return this.makeRequest('/system/status');
    }

    public async sendCommand(command: string) {
        return this.makeRequest('/system/remote', 'POST', { command });
    }
}