export type TVCommand = 'POWER' | 'VOLUME_UP' | 'VOLUME_DOWN' | 'CHANNEL_UP' | 'CHANNEL_DOWN' | 'MUTE' | 'UNMUTE';

export interface AuthResponse {
    token: string;
    expiresIn: number;
    refreshToken: string;
}