class BraviaAuth {
    private authToken: string | null = null;

    constructor(private clientId: string, private clientSecret: string) {}

    async authenticate(): Promise<void> {
        const response = await fetch('https://api.bravia.tv/authenticate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                clientId: this.clientId,
                clientSecret: this.clientSecret,
            }),
        });

        if (!response.ok) {
            throw new Error('Authentication failed');
        }

        const data = await response.json();
        this.authToken = data.token;
    }

    getAuthToken(): string | null {
        return this.authToken;
    }
}

export default BraviaAuth;