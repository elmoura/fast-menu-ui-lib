import type { Meta, StoryObj } from "@storybook/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "antd";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "../Button";
import { InputField } from ".";

const schema = z.object({
  email: z.string().email("E-mail inválido"),
});

type FormData = z.infer<typeof schema>;

const InputFieldDemo = () => {
  const { control, handleSubmit } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { email: "" },
  });

  return (
    <Form
      layout="vertical"
      onFinish={handleSubmit(console.log)}
      className="w-80"
    >
      <InputField
        label="E-mail"
        placeholder="seu@email.com"
        controllerProps={{ control, name: "email" }}
      />
      <Button type="primary" htmlType="submit" className="mt-4">
        Enviar
      </Button>
    </Form>
  );
};

const meta = {
  title: "Components/InputField",
  component: InputFieldDemo,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof InputFieldDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
