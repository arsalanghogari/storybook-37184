import { composeStories } from '@storybook/react-vite';
import { expect, test } from 'vitest';

import * as stories from '../src/Plain.stories';

test('a story with no addon imports', () => {
  expect(composeStories(stories).Primary.args.label).toBe('Save');
});
