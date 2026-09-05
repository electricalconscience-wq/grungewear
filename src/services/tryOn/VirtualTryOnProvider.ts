import { BodyProfile, Garment } from '@/types';

/**
 * Provider-agnostic virtual try-on interface. The Try-On Studio screen only
 * ever talks to this interface — swapping the local demo renderer for a real
 * hosted model later means writing one new class that implements it and
 * pointing `getVirtualTryOnProvider()` at it, with zero UI changes.
 */
export interface VirtualTryOnRequest {
  bodyProfile: BodyProfile;
  primaryGarment: Garment;
  /** Extra closet items layered into the same render (e.g. shoes, a jacket). */
  additionalGarments: Garment[];
}

export interface VirtualTryOnResult {
  resultImageUri: string;
  /** True when the image came from the local demo renderer, not a real model. */
  isMock: boolean;
  providerId: string;
}

export interface VirtualTryOnProvider {
  id: string;
  displayName: string;
  /** Whether this provider believes it can currently serve a real (non-mock) request. */
  isConfigured(): boolean;
  generate(request: VirtualTryOnRequest): Promise<VirtualTryOnResult>;
}

export class VirtualTryOnError extends Error {}
