import { Form } from "antd";
import { Controller, type FieldValues } from "react-hook-form";
import type { FunctionComponent } from "react";

import { Switch, type SwitchProps } from "../Switch";
import type { ControllerFieldProps } from "../types/ControllerFieldProps";

export type SwitchFieldProps<TFieldValues extends FieldValues = FieldValues> =
  Omit<SwitchProps, "label" | "value" | "onChange"> & {
    label?: string;
    controllerProps: ControllerFieldProps<TFieldValues>;
  };

export function SwitchField<TFieldValues extends FieldValues = FieldValues>({
  controllerProps,
  label,
  ...switchProps
}: SwitchFieldProps<TFieldValues>) {
  const { control, name } = controllerProps;

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Form.Item
          label={label}
          validateStatus={fieldState.error ? "error" : undefined}
          help={fieldState.error?.message}
          className="mb-0 w-full"
        >
          <Switch
            {...switchProps}
            value={field.value as 0 | 1}
            onChange={field.onChange}
            label={undefined}
          />
        </Form.Item>
      )}
    />
  );
}

export default SwitchField as FunctionComponent<SwitchFieldProps>;
