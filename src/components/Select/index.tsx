import {
  Select as AntdSelect,
  type SelectProps as AntdSelectProps,
} from "antd";
import type { FunctionComponent } from "react";

export type SelectOption = {
  label: string;
  value: string | number;
  disabled?: boolean;
};

export type SelectProps = AntdSelectProps & {
  label?: string;
  options?: SelectOption[];
};

export const Select: FunctionComponent<SelectProps> = ({
  label,
  className,
  options,
  ...rest
}) => {
  return (
    <div className="flex w-full flex-col">
      {label && (
        <label className="pb-2 text-sm font-semibold text-ink">{label}</label>
      )}
      <AntdSelect
        className={`w-full ${className ?? ""}`}
        options={options}
        {...rest}
      />
    </div>
  );
};

export default Select;
