import { Form } from "antd";
import { Controller, type FieldValues } from "react-hook-form";
import type { FunctionComponent } from "react";

import { Select, type SelectProps } from "../Select";
import type { ControllerFieldProps } from "../types/ControllerFieldProps";

export type SelectFieldProps<TFieldValues extends FieldValues = FieldValues> =
  Omit<SelectProps, "label"> & {
    label?: string;
    controllerProps: ControllerFieldProps<TFieldValues>;
  };

export function SelectField<TFieldValues extends FieldValues = FieldValues>({
  controllerProps,
  label,
  ...selectProps
}: SelectFieldProps<TFieldValues>) {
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
            <Select {...selectProps} {...fieldProps} label={undefined} />
          </Form.Item>
        );
      }}
    />
  );
}

export default SelectField as FunctionComponent<SelectFieldProps>;
