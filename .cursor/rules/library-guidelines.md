Usamos React para construir e expor nossos componentes. Reaproveitamos, sempre que possível, componentes pré prontos do Ant Design. Estilizamos com Tailwind. Mantenha o código limpo, enxuto e 100% funcional sempre.

### Ant Design - Componentes e Formulários

**Regra:** Priorize componentes Ant Design e integre com react-hook-form.

```tsx
// pages/settings/components/SettingsForm.tsx
import { Form, Input, Button, Select, Switch, message } from "antd";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const settingsSchema = z.object({
  appName: z.string().min(3, "Nome deve ter no mínimo 3 caracteres"),
  theme: z.enum(["light", "dark"]),
  language: z.enum(["pt-BR", "en-US"]),
  autoSave: z.boolean(),
});

type SettingsFormData = z.infer<typeof settingsSchema>;

export const SettingsForm = () => {
  const [messageApi, contextHolder] = message.useMessage();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SettingsFormData>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      theme: "light",
      language: "pt-BR",
      autoSave: true,
    },
  });

  const onSubmit = async (data: SettingsFormData) => {
    try {
      // Salvar configurações via IPC
      await window.electronAPI.writeFile("settings.json", JSON.stringify(data));
      messageApi.success("Configurações salvas com sucesso!");
    } catch (error) {
      messageApi.error("Erro ao salvar configurações");
    }
  };

  return (
    <>
      {contextHolder}
      <Form layout="vertical" onFinish={handleSubmit(onSubmit)}>
        <Controller
          name="appName"
          control={control}
          render={({ field }) => (
            <Form.Item
              label="Nome do App"
              validateStatus={errors.appName ? "error" : ""}
              help={errors.appName?.message}
            >
              <Input {...field} placeholder="Digite o nome do aplicativo" />
            </Form.Item>
          )}
        />

        <Controller
          name="theme"
          control={control}
          render={({ field }) => (
            <Form.Item label="Tema">
              <Select {...field}>
                <Select.Option value="light">Claro</Select.Option>
                <Select.Option value="dark">Escuro</Select.Option>
              </Select>
            </Form.Item>
          )}
        />

        <Controller
          name="autoSave"
          control={control}
          render={({ field }) => (
            <Form.Item label="Auto Save">
              <Switch checked={field.value} onChange={field.onChange} />
            </Form.Item>
          )}
        />

        <Form.Item>
          <Button type="primary" htmlType="submit">
            Salvar Configurações
          </Button>
        </Form.Item>
      </Form>
    </>
  );
};
```
