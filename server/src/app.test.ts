import { describe, expect, it, vi } from 'vitest';
import request from 'supertest';

// The health test runs without a database: the db client is replaced by a fake.
vi.mock('./lib/db', () => ({ db: { user: { count: vi.fn().mockResolvedValue(0) } } }));

const { createApp } = await import('./app');

describe('GET /api/health', () => {
  it('returns ok and the user count', async () => {
    const res = await request(createApp()).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ ok: true, users: 0 });
  });

  it('returns JSON 404 for unknown API routes', async () => {
    const res = await request(createApp()).get('/api/nothing-here');
    expect(res.status).toBe(404);
  });
});
