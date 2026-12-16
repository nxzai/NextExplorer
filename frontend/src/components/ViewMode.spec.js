import { mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';
import ViewMode from './ViewMode.vue';

vi.mock('vue-i18n', () => ({ useI18n: () => ({ t: (key) => key }) }));
vi.mock('@/stores/settings', async () => {
  const { reactive } = await import('vue');
  return {
    useSettingsStore: () =>
      reactive({
        view: 'grid',
        listView() {
          this.view = 'list';
        },
      }),
  };
});

describe('view controls', () => {
  it('announces the current view and the mobile menu state', async () => {
    const wrapper = mount(ViewMode);
    expect(wrapper.get('[aria-pressed="true"]').attributes('title')).toBe('view.grid');
    await wrapper.get('[title="view.list"]').trigger('click');
    expect(wrapper.get('[aria-pressed="true"]').attributes('title')).toBe('view.list');
    const toggle = wrapper.get('[aria-expanded]');
    expect(toggle.attributes('aria-expanded')).toBe('false');
    await toggle.trigger('click');
    expect(toggle.attributes('aria-expanded')).toBe('true');
  });
});
