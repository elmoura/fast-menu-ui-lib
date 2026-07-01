import type { Meta, StoryObj } from "@storybook/react";
import { fn } from "@storybook/test";
import { useState } from "react";

import { Switch, type SwitchValue } from ".";

const ControlledSwitch = () => {
  const [value, setValue] = useState<SwitchValue>(0);

  return (
    <div className="flex flex-col gap-2">
      <Switch label="Ativo" value={value} onChange={setValue} />
      <span className="text-sm text-steel">Valor: {value}</span>
    </div>
  );
};

const meta = {
  title: "Components/Switch",
  component: Switch,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  args: { onChange: fn() },
} satisfies Meta<typeof Switch>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Off: Story = {
  args: {
    label: "Ativo",
    value: 0,
  },
};

export const On: Story = {
  args: {
    label: "Ativo",
    value: 1,
  },
};

export const Controlled: Story = {
  render: () => <ControlledSwitch />,
};
