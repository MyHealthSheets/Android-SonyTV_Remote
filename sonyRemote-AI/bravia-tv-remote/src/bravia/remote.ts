class BraviaRemote {
    constructor(private client: BraviaClient) {}

    sendCommand(command: string): Promise<void> {
        return this.client.sendCommand(command);
    }

    getStatus(): Promise<any> {
        return this.client.getStatus();
    }
}

export default BraviaRemote;