import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Pagination } from './Pagination';

const meta: Meta<typeof Pagination> = {
  title: 'Components/Pagination',
  component: Pagination,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Smart page navigation with automatic ellipsification, configurable sibling count, edge buttons (first/last), and 3 size variants.',
      },
    },
  },
  argTypes: {
    size:         { control: 'select', options: ['sm', 'md', 'lg'] },
    showEdges:    { control: 'boolean' },
    siblingCount: { control: 'number' },
    testId:       { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof Pagination>;

function PaginationDemo(props: Partial<React.ComponentProps<typeof Pagination>> & { initialPage?: number }) {
  const [page, setPage] = useState(props.initialPage ?? 1);
  return (
    <Pagination
      page={page}
      totalPages={props.totalPages ?? 10}
      onPageChange={setPage}
      size={props.size}
      showEdges={props.showEdges}
      siblingCount={props.siblingCount}
      testId={props.testId}
    />
  );
}

export const Default: Story = {
  render: () => <PaginationDemo totalPages={10} initialPage={5} testId="pagination" />,
};

export const FewPages: Story = {
  render: () => <PaginationDemo totalPages={4} />,
};

export const ManyPages: Story = {
  render: () => <PaginationDemo totalPages={50} initialPage={25} />,
};

export const WithoutEdges: Story = {
  render: () => <PaginationDemo totalPages={10} initialPage={5} showEdges={false} />,
};

export const SmallSize: Story = {
  render: () => <PaginationDemo totalPages={10} initialPage={3} size="sm" />,
};

export const LargeSize: Story = {
  render: () => <PaginationDemo totalPages={10} initialPage={3} size="lg" />,
};

export const WideSiblings: Story = {
  render: () => <PaginationDemo totalPages={20} initialPage={10} siblingCount={2} />,
};
