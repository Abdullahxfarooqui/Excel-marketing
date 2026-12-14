import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// Regression: the Supabase client is imported at the app root through
// AuthProvider. With no committed .env, a missing variable must not throw at
// import time, or the whole public site fails to render.
describe('supabase client configuration', () => {
  beforeEach(() => {
    vi.resetModules();
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it('loads without throwing and reports unconfigured when the variables are missing', async () => {
    vi.stubEnv('VITE_SUPABASE_URL', '');
    vi.stubEnv('VITE_SUPABASE_ANON_KEY', '');
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    const mod = await import('../lib/supabase');

    expect(mod.isSupabaseConfigured).toBe(false);
    expect(mod.supabase).toBeDefined();
    expect(errorSpy).toHaveBeenCalledTimes(1);
    expect(String(errorSpy.mock.calls[0][0])).toContain('VITE_SUPABASE_URL');
  });

  it('reports configured and stays quiet when both variables are set', async () => {
    vi.stubEnv('VITE_SUPABASE_URL', 'https://example.supabase.co');
    vi.stubEnv('VITE_SUPABASE_ANON_KEY', 'test-anon-key');
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    const mod = await import('../lib/supabase');

    expect(mod.isSupabaseConfigured).toBe(true);
    expect(errorSpy).not.toHaveBeenCalled();
  });
});
