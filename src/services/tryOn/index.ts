import { MockTryOnProvider } from './MockTryOnProvider';
import { RemoteTryOnProvider } from './RemoteTryOnProvider';
import { VirtualTryOnProvider } from './VirtualTryOnProvider';

export * from './VirtualTryOnProvider';
export { MockTryOnProvider } from './MockTryOnProvider';
export { RemoteTryOnProvider } from './RemoteTryOnProvider';

let cachedProvider: VirtualTryOnProvider | null = null;

/**
 * Chooses which provider the app talks to. `EXPO_PUBLIC_TRYON_PROVIDER` is a
 * public, build-time flag (not a secret) that simply picks which client to
 * use — the real API key lives only on the server route the remote provider
 * calls. Defaults to the local mock so the app works with zero setup.
 */
export function getVirtualTryOnProvider(): VirtualTryOnProvider {
  if (cachedProvider) return cachedProvider;

  const wantsRemote = process.env.EXPO_PUBLIC_TRYON_PROVIDER === 'remote';
  cachedProvider = wantsRemote ? new RemoteTryOnProvider() : new MockTryOnProvider();
  return cachedProvider;
}

/** Test-only hook to reset the memoized provider between test cases. */
export function __resetVirtualTryOnProviderForTests(): void {
  cachedProvider = null;
}
