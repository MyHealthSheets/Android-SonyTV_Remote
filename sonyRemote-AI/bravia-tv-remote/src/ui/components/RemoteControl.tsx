import React from 'react';

const RemoteControl: React.FC = () => {
    const handleButtonClick = (command: string) => {
        // Logic to send command to the TV
        console.log(`Sending command: ${command}`);
    };

    return (
        <div className="remote-control">
            <h2>TV Remote Control</h2>
            <div className="button-group">
                <button onClick={() => handleButtonClick('POWER')}>Power</button>
                <button onClick={() => handleButtonClick('VOLUME_UP')}>Volume Up</button>
                <button onClick={() => handleButtonClick('VOLUME_DOWN')}>Volume Down</button>
                <button onClick={() => handleButtonClick('CHANNEL_UP')}>Channel Up</button>
                <button onClick={() => handleButtonClick('CHANNEL_DOWN')}>Channel Down</button>
                <button onClick={() => handleButtonClick('MUTE')}>Mute</button>
                <button onClick={() => handleButtonClick('UNMUTE')}>Unmute</button>
            </div>
        </div>
    );
};

export default RemoteControl;