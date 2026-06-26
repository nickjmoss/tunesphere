export default async (req: Request) => {
    const clientId = process.env.CLIENT_ID;
    const clientSecret = process.env.CLIENT_SECRET;

    if (!clientId || !clientSecret) {
        return Response.json(
            { error: 'Missing Spotify credentials' },
            { status: 500 },
        );
    }

    try {
        const url = new URL(req.url);
        const refreshToken = url.searchParams.get('refresh_token') ?? '';

        const authString = Buffer.from(`${clientId}:${clientSecret}`).toString(
            'base64',
        );

        const tokenResp = await fetch(
            'https://accounts.spotify.com/api/token',
            {
                method: 'POST',
                headers: {
                    Authorization: `Basic ${authString}`,
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: new URLSearchParams({
                    grant_type: 'refresh_token',
                    refresh_token: refreshToken,
                }).toString(),
            },
        );

        const data = (await tokenResp.json()) as {
            access_token?: string;
            refresh_token?: string;
            error?: string;
        };

        // An expired or revoked refresh token returns invalid_grant. Surface it
        // with a 401 so the client knows to discard the token and re-authenticate
        // rather than retrying.
        if (!tokenResp.ok || data.error) {
            return Response.json(
                { error: data.error ?? 'invalid_grant' },
                { status: 401 },
            );
        }

        // Spotify may rotate the refresh token; pass it through only when present
        // so the client can persist it and extend the six-month window.
        return Response.json({
            access_token: data.access_token,
            ...(data.refresh_token
                ? { refresh_token: data.refresh_token }
                : {}),
        });
    } catch (err) {
        // Network/parse failures are transient — return 500 so the client treats
        // this as retryable and does not force the user to sign in again.
        console.error(err);
        return Response.json({ error: String(err) }, { status: 500 });
    }
};
