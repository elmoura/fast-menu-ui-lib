import { Form } from "antd";
import { Controller, type FieldValues } from "react-hook-form";
import type { FunctionComponent } from "react";

import { Input, type InputProps } from "../Input";
import type { ControllerFieldProps } from "../types/ControllerFieldProps";

export type InputFieldProps<TFieldValues extends FieldValues = FieldValues> =
  Omit<InputProps, "label"> & {
    label?: string;
    controllerProps: ControllerFieldProps<TFieldValues>;
  };

export function InputField<TFieldValues extends FieldValues = FieldValues>({
  controllerProps,
  label,
  ...inputProps
}: InputFieldProps<TFieldValues>) {
  const { control, name } = controllerProps;

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const { ref: _ref, ...fieldProps } = field;

        return (
          <Form.Item
            label={label}
            validateStatus={fieldState.error ? "error" : undefined}
            help={fieldState.error?.message}
            className="mb-0 w-full"
          >
            <Input {...inputProps} {...fieldProps} label={undefined} />
          </Form.Item>
        );
      }}
    />
  );
}

export default InputField as FunctionComponent<InputFieldProps>;
