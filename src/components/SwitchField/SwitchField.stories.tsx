import type { Meta, StoryObj } from "@storybook/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "antd";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "../Button";
import { SwitchField } from ".";

const schema = z.object({
  isActive: z.union([z.literal(0), z.literal(1)]),
});

type FormData = z.infer<typeof schema>;

const SwitchFieldDemo = () => {
  const { control, handleSubmit, watch } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { isActive: 0 },
  });

  const value = watch("isActive");

  return (
    <Form
      layout="vertical"
      onFinish={handleSubmit(console.log)}
      className="w-80"
    >
      <SwitchField
        label="Produto ativo"
        controllerProps={{ control, name: "isActive" }}
      />
      <p className="mb-4 text-sm text-steel">Valor no formulário: {value}</p>
      <Button type="primary" htmlType="submit">
        Salvar
      </Button>
    </Form>
  );
};

const meta = {
  title: "Components/SwitchField",
  component: SwitchFieldDemo,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof SwitchFieldDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
