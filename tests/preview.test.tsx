import { composeStories, setProjectAnnotations } from '@storybook/react-vite';
import { expect, test } from 'vitest';

import * as preview from '../.storybook/preview';
import * as stories from '../src/Plain.stories';

test('a plain story with the preview, which imports addon-themes', () => {
  setProjectAnnotations(preview);
  expect(composeStories(stories).Primary.args.label).toBe('Save');
});
