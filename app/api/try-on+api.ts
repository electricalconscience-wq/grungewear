/**
 * Server-only route for real virtual try-on generation.
 *
 * This file runs on the Expo Router API-route server (or, in production,
 * behind the same contract as an equivalent Supabase Edge Function) — never
 * in the client bundle. That is where the paid provider's API key belongs:
 * it is read here from a plain (non `EXPO_PUBLIC_`) environment variable, so
 * it is never shipped to a device. See `.env.example` for the variables
 * this route expects.
 *
 * The client only ever calls this same-origin path via `RemoteTryOnProvider`
 * — it never holds a provider key itself. Until `TRYON_API_KEY` and
 * `TRYON_API_URL` are set, this route responds 501 and the app keeps using
 * the local mock renderer.
 */

interface TryOnRequestBody {
  referenceImageUri?: string;
  garmentImageUri?: string;
  additionalGarmentImageUris?: string[];
}

export async function POST(request: Request): Promise<Response> {
  const apiKey = process.env.TRYON_API_KEY;
  const apiUrl = process.env.TRYON_API_URL;

  if (!apiKey || !apiUrl) {
    return Response.json(
      {
        error:
          'No real virtual try-on provider is configured on the server. Set TRYON_API_KEY and TRYON_API_URL to enable it.',
      },
      { status: 501 },
    );
  }

  let body: TryOnRequestBody;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Request body must be JSON.' }, { status: 400 });
  }

  if (!body.referenceImageUri || !body.garmentImageUri) {
    return Response.json(
      { error: 'referenceImageUri and garmentImageUri are required.' },
      { status: 400 },
    );
  }

  try {
    const providerResponse = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        referenceImageUri: body.referenceImageUri,
        garmentImageUri: body.garmentImageUri,
        additionalGarmentImageUris: body.additionalGarmentImageUris ?? [],
      }),
    });

    if (!providerResponse.ok) {
      const text = await providerResponse.text().catch(() => '');
      return Response.json(
        { error: `Try-on provider returned an error: ${text || providerResponse.status}` },
        { status: 502 },
      );
    }

    const data = (await providerResponse.json()) as { resultImageUri?: string };
    if (!data.resultImageUri) {
      return Response.json(
        { error: 'Try-on provider response did not include a result image.' },
        { status: 502 },
      );
    }

    return Response.json({ resultImageUri: data.resultImageUri });
  } catch {
    return Response.json(
      { error: 'Unexpected error while contacting the try-on provider.' },
      { status: 500 },
    );
  }
}
