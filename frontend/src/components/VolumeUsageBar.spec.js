import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';
import VolumeUsageBar from './VolumeUsageBar.vue';

describe('volume usage labels', () => {
  it.each([0, 47, 85, 100])('keeps %i%% beside the compact track', (used) => {
    const bar = mount(VolumeUsageBar, { props: { compact: true, usage: { total: 100, used } } });
    const label = bar.get('span');
    expect(label.text()).toBe(`${used}%`);
    expect(label.element.previousElementSibling).toBe(
      bar.element.firstElementChild.firstElementChild
    );
  });
});
