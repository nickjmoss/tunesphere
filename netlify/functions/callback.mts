const STATE_COOKIE = 'spotify_auth_state';

export default async (req: Request) => {
    const clientId = process.env.CLIENT_ID;
    const clientSecret = process.env.CLIENT_SECRET;
    const redirectUri =
        process.env.REDIRECT_URL || 'http://localhost:6060/api/callback';
    const mainUrl = process.env.MAIN_URL || 'http://localhost:6060';

    if (!clientId || !clientSecret) {
        return new Response('Missing Spotify credentials', { status: 500 });
    }

    const url = new URL(req.url);
    const code = url.searchParams.get('code');
    const state = url.searchParams.get('state');

    if (state === null) {
        const params = new URLSearchParams({ error: 'state_mismatch' });
        return new Response(null, {
            status: 302,
            headers: { Location: `/#${params.toString()}` },
        });
    }

    const authString = Buffer.from(`${clientId}:${clientSecret}`).toString(
        'base64',
    );

    const tokenResp = await fetch('https://accounts.spotify.com/api/token', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
            Authorization: `Basic ${authString}`,
        },
        body: new URLSearchParams({
            code: code ?? '',
            redirect_uri: redirectUri,
            grant_type: 'authorization_code',
        }).toString(),
    });

    const data = (await tokenResp.json()) as {
        access_token?: string;
        refresh_token?: string;
    };

    const params = new URLSearchParams({
        access_token: data.access_token ?? '',
        refresh_token: data.refresh_token ?? '',
    });

    return new Response(null, {
        status: 302,
        headers: {
            Location: `${mainUrl}/?${params.toString()}`,
            'Set-Cookie': `${STATE_COOKIE}=; Path=/; Max-Age=0`,
        },
    });
};
