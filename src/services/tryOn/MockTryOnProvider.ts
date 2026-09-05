import { generateId } from '@/lib/id';
import { makeMockUri } from '@/lib/garmentVisuals';
import {
  VirtualTryOnError,
  VirtualTryOnProvider,
  VirtualTryOnRequest,
  VirtualTryOnResult,
} from './VirtualTryOnProvider';

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Local, offline "renderer" used by default so the whole app is clickable
 * without any API key or network call. It does not synthesize a real image —
 * it hands back a stable placeholder reference that the UI renders as a
 * stylized mock and clearly labels as a demo, matching the real result
 * shape so screens don't need to branch on which provider produced it.
 */
export class MockTryOnProvider implements VirtualTryOnProvider {
  id = 'mock-provider';
  displayName = 'Rewear Demo Renderer';

  isConfigured(): boolean {
    return true;
  }

  async generate(request: VirtualTryOnRequest): Promise<VirtualTryOnResult> {
    if (!request.bodyProfile.referencePhotoUri) {
      throw new VirtualTryOnError(
        'Add a full-body reference photo to your Body Profile before generating a try-on.',
      );
    }

    // Simulate render latency so the loading state is easy to see and test.
    await wait(1200 + Math.random() * 600);

    const seed = generateId();
    return {
      resultImageUri: makeMockUri('result', seed),
      isMock: true,
      providerId: this.id,
    };
  }
}
