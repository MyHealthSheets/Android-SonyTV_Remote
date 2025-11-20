# Bravia TV Remote Application

This project is a basic remote control application for Sony Bravia TVs. It allows users to authenticate with their TV and send remote commands through a user-friendly interface.

## Features

- Authenticate with Sony Bravia TV
- Send remote commands (e.g., power on/off, volume control)
- User interface for easy interaction

## Project Structure

```
bravia-tv-remote
├── src
│   ├── index.ts                # Entry point of the application
│   ├── bravia
│   │   ├── auth.ts             # Handles authentication with the TV
│   │   └── remote.ts           # Sends commands to the TV
│   ├── services
│   │   └── braviaClient.ts     # Interacts with the Bravia TV API
│   ├── ui
│   │   ├── App.tsx             # Main UI component
│   │   └── components
│   │       └── RemoteControl.tsx # UI for controlling the TV
│   └── types
│       └── index.ts            # TypeScript types and interfaces
├── package.json                 # npm configuration
├── tsconfig.json                # TypeScript configuration
└── README.md                    # Project documentation
```

## Installation

1. Clone the repository:
   ```
   git clone https://github.com/breunigs/bravia-auth-and-remote.git
   cd bravia-auth-and-remote
   ```

2. Install dependencies:
   ```
   npm install
   ```

## Usage

1. Start the application:
   ```
   npm start
   ```

2. Follow the on-screen instructions to authenticate with your Sony Bravia TV and start using the remote control features.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.