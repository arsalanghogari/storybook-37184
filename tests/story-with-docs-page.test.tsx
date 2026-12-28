import { composeStories } from '@storybook/react-vite';
import { expect, test } from 'vitest';

import * as stories from '../src/WithDocsPage.stories';

test('a story that imports addon-docs/blocks for its docs page', () => {
  expect(composeStories(stories).Primary.args.label).toBe('Save');
});
