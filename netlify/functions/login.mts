import crypto from 'node:crypto';

const STATE_COOKIE = 'spotify_auth_state';
const SCOPE = [
    'user-read-private',
    'user-read-email',
    'user-read-recently-played',
    'user-top-read',
    'user-follow-read',
    'playlist-read-private',
    'playlist-read-collaborative',
    'playlist-modify-public',
    'user-library-read',
    'user-library-modify',
    'playlist-modify-private',
    'user-read-playback-state',
    'user-read-currently-playing',
    'user-modify-playback-state',
].join(' ');

const generateRandomString = (length: number) =>
    crypto.randomBytes(60).toString('hex').slice(0, length);

export default async () => {
    const clientId = process.env.CLIENT_ID;
    const redirectUri =
        process.env.REDIRECT_URL || 'http://localhost:6060/api/callback';

    if (!clientId) {
        return new Response('Missing CLIENT_ID', { status: 500 });
    }

    const state = generateRandomString(16);
    const params = new URLSearchParams({
        response_type: 'code',
        client_id: clientId,
        scope: SCOPE,
        redirect_uri: redirectUri,
        state,
    });

    return new Response(null, {
        status: 302,
        headers: {
            Location: `https://accounts.spotify.com/authorize?${params.toString()}`,
            'Set-Cookie': `${STATE_COOKIE}=${state}; Path=/`,
        },
    });
};
