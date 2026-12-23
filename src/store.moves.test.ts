import { describe, expect, it, vi } from 'vitest';
import { ComponentType as CT } from './model/discord-components-v2-schema';
import { validateTree } from './validation/rules';
import type { ComponentNode } from './model/node';

const load = async () => {
  vi.resetModules();
  const { useBuilderStore } = await import('./store/useBuilderStore');
  const s = useBuilderStore.getState();
  s.addComponent(CT.Container, { parentKey: null, index: 0, slot: 'child' });
  return useBuilderStore;
};

describe('store placement fixes', () => {
  it('addSmart(Button) fills the new Action Row inside the last Container', async () => {
    const store = await load();
    const res = store.getState().addSmart(CT.Button);
    expect(res.ok).toBe(true);
    const s = store.getState();
    const row = s.tree[0].children.find((c) => c.type === CT.ActionRow);
    expect(row).toBeDefined();
    expect(row!.children.some((c) => c.type === CT.Button)).toBe(true);
  });

  it('moving a root node down lands on the dropped slot, not one past it', async () => {
    const store = await load();
    let s = store.getState();
    s.addComponent(CT.TextDisplay, { parentKey: null, index: 1, slot: 'child' });
    s = store.getState();
    s.addComponent(CT.Separator, { parentKey: null, index: 2, slot: 'child' });
    s = store.getState();
    const [container, text, sep] = s.tree;
    expect(s.moveNode(container.key, { parentKey: null, index: 2, slot: 'child' }).ok).toBe(true);
    s = store.getState();
    expect(s.tree.map((n) => n.key)).toEqual([text.key, container.key, sep.key]);
  });

  it('moving a root node down past the next node swaps the two', async () => {
    const store = await load();
    let s = store.getState();
    s.addComponent(CT.TextDisplay, { parentKey: null, index: 1, slot: 'child' });
    s = store.getState();
    const [container, text] = s.tree;
    expect(s.moveNode(container.key, { parentKey: null, index: 3, slot: 'child' }).ok).toBe(true);
    s = store.getState();
    expect(s.tree.map((n) => n.key)).toEqual([text.key, container.key]);
  });
});

describe('validateTree Section children', () => {
  it('flags a non-TextDisplay child', () => {
    const accessory: ComponentNode = {
      key: 'a',
      type: CT.Thumbnail,
      data: { type: CT.Thumbnail, media: { url: 'https://example.com/t.png' } },
      children: [],
    };
    const button: ComponentNode = {
      key: 'b',
      type: CT.Button,
      data: { type: CT.Button, style: 1, label: 'x', custom_id: 'b' },
      children: [],
    };
    const section: ComponentNode = {
      key: 's',
      type: CT.Section,
      data: { type: CT.Section, components: [] },
      accessory,
      children: [button],
    };
    const issues = validateTree([section]);
    expect(issues.some((i) => /only hold Text Displays/.test(i.message))).toBe(true);
  });
});
