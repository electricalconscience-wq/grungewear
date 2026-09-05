import {
  VirtualTryOnError,
  VirtualTryOnProvider,
  VirtualTryOnRequest,
  VirtualTryOnResult,
} from './VirtualTryOnProvider';

/**
 * Calls a secure server route (`app/api/try-on+api.ts`) that in turn calls a
 * real image-generation provider. No API key ever lives in this file or
 * anywhere else in the app bundle — the route reads its credentials from a
 * server-only environment variable and this class only ever holds a same-
 * origin path.
 */
export class RemoteTryOnProvider implements VirtualTryOnProvider {
  id = 'remote-provider';
  displayName = 'AI Try-On';

  constructor(private endpoint: string = '/api/try-on') {}

  isConfigured(): boolean {
    // The client can't see server secrets; it optimistically assumes the
    // route is wired up and surfaces a clear error if the server disagrees.
    return true;
  }

  async generate(request: VirtualTryOnRequest): Promise<VirtualTryOnResult> {
    const response = await fetch(this.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        referenceImageUri: request.bodyProfile.referencePhotoUri,
        garmentImageUri: request.primaryGarment.croppedImageUri ?? request.primaryGarment.imageUri,
        additionalGarmentImageUris: request.additionalGarments.map(
          (garment) => garment.croppedImageUri ?? garment.imageUri,
        ),
      }),
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      const message =
        (data && typeof data === 'object' && 'error' in data && String(data.error)) ||
        'The try-on provider could not generate an image right now.';
      throw new VirtualTryOnError(message);
    }

    if (!data?.resultImageUri) {
      throw new VirtualTryOnError('The try-on provider returned an unexpected response.');
    }

    return {
      resultImageUri: data.resultImageUri,
      isMock: false,
      providerId: this.id,
    };
  }
}
