import type { Meta, StoryObj } from '@storybook/react';
import { FileUploader } from './FileUploader';

const meta: Meta<typeof FileUploader> = {
  title: 'Components/FileUploader',
  component: FileUploader,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Drag-and-drop file upload zone. Supports single/multi-file selection, file type filtering, max-size validation, and an animated file list.',
      },
    },
  },
  argTypes: {
    multiple:  { control: 'boolean' },
    disabled:  { control: 'boolean' },
    accept:    { control: 'text' },
    label:     { control: 'text' },
    helperText:{ control: 'text' },
    testId:    { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof FileUploader>;

export const Default: Story = {
  args: {
    label: 'Upload files',
    helperText: 'Drag and drop or click to browse.',
    testId: 'file-uploader',
  },
};

export const MultiFile: Story = {
  args: {
    label: 'Upload multiple files',
    multiple: true,
    helperText: 'Select as many files as you need.',
  },
};

export const ImagesOnly: Story = {
  args: {
    label: 'Upload image',
    accept: 'image/png, image/jpeg, image/webp',
    helperText: 'PNG, JPEG, or WebP format.',
  },
};

export const WithMaxSize: Story = {
  args: {
    label: 'Upload document',
    accept: '.pdf,.docx',
    maxSize: 5 * 1024 * 1024, // 5 MB
    helperText: 'PDF or DOCX, max 5 MB.',
  },
};

export const Disabled: Story = {
  args: {
    label: 'File upload (disabled)',
    disabled: true,
  },
};
