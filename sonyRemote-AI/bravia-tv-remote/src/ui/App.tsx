import React, { useState } from 'react';
import RemoteControl from './components/RemoteControl';
import { BraviaAuth } from '../bravia/auth';
import { BraviaRemote } from '../bravia/remote';

const App: React.FC = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const authenticate = async () => {
        const auth = new BraviaAuth();
        try {
            await auth.authenticate();
            setIsAuthenticated(true);
        } catch (err) {
            setError('Authentication failed. Please try again.');
        }
    };

    return (
        <div>
            <h1>Bravia TV Remote</h1>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            {!isAuthenticated ? (
                <button onClick={authenticate}>Authenticate</button>
            ) : (
                <RemoteControl />
            )}
        </div>
    );
};

export default App;