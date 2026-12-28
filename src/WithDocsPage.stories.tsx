import { Controls, Primary as PrimaryBlock, Title } from '@storybook/addon-docs/blocks';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from './Button';

const meta = {
  component: Button,
  args: { label: 'Save' },
  parameters: {
    docs: {
      page: () => (
        <>
          <Title />
          <PrimaryBlock />
          <Controls />
        </>
      ),
    },
  },
} satisfies Meta<typeof Button>;

export default meta;

export const Primary: StoryObj<typeof meta> = {};
