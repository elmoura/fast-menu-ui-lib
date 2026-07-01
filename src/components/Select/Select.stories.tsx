import type { Meta, StoryObj } from "@storybook/react";

import { Select } from ".";

const meta = {
  title: "Components/Select",
  component: Select,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    placeholder: "Selecione uma opção",
    options: [
      { label: "Opção A", value: "a" },
      { label: "Opção B", value: "b" },
      { label: "Opção C", value: "c" },
    ],
  },
};

export const WithLabel: Story = {
  args: {
    label: "Unidade",
    placeholder: "Selecione a unidade",
    options: [
      { label: "Matriz", value: "1" },
      { label: "Filial Centro", value: "2" },
    ],
  },
};
