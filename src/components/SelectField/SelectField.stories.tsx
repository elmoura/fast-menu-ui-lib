import type { Meta, StoryObj } from "@storybook/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "antd";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "../Button";
import { SelectField } from ".";

const schema = z.object({
  unit: z.string().min(1, "Selecione uma unidade"),
});

type FormData = z.infer<typeof schema>;

const SelectFieldDemo = () => {
  const { control, handleSubmit } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { unit: undefined },
  });

  return (
    <Form
      layout="vertical"
      onFinish={handleSubmit(console.log)}
      className="w-80"
    >
      <SelectField
        label="Unidade"
        placeholder="Selecione a unidade"
        options={[
          { label: "Matriz", value: "1" },
          { label: "Filial Centro", value: "2" },
        ]}
        controllerProps={{ control, name: "unit" }}
      />
      <Button type="primary" htmlType="submit" className="mt-4">
        Confirmar
      </Button>
    </Form>
  );
};

const meta = {
  title: "Components/SelectField",
  component: SelectFieldDemo,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof SelectFieldDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
