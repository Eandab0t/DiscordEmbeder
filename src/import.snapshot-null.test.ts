import { describe, expect, it } from 'vitest';
import { parsePayloadJson } from './import/parse';
import { ComponentType as CT } from './model/discord-components-v2-schema';

describe('import: malformed snapshots and Section children', () => {
  it('reports a clean error instead of throwing when message_snapshots[0] is null', () => {
    const r = parsePayloadJson(JSON.stringify({ flags: 16384, components: [], message_snapshots: [null] }));
    expect(r.ok).toBe(false);
    expect(r.errors.length).toBeGreaterThan(0);
  });

  it('rejects a non-TextDisplay child inside a Section', () => {
    const r = parsePayloadJson(
      JSON.stringify({
        flags: 32768,
        components: [
          {
            type: CT.Section,
            components: [{ type: CT.Button, style: 1, label: 'Nope', custom_id: 'x' }],
            accessory: { type: CT.Thumbnail, media: { url: 'https://example.com/t.png' } },
          },
        ],
      }),
    );
    expect(r.ok).toBe(false);
    expect(r.errors.some((e) => /direct child of a Section/.test(e.message))).toBe(true);
  });
});
