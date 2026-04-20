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

        const data = (await tokenResp.json()) as { access_token?: string };
        return Response.json({ access_token: data.access_token });
    } catch (err) {
        console.error(err);
        return Response.json({ error: String(err) });
    }
};
