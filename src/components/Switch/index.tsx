import {
  Switch as AntdSwitch,
  type SwitchProps as AntdSwitchProps,
} from "antd";
import type { FunctionComponent } from "react";

export type SwitchValue = 0 | 1;

export type SwitchProps = Omit<
  AntdSwitchProps,
  "checked" | "defaultChecked" | "onChange" | "value"
> & {
  label?: string;
  value?: SwitchValue;
  defaultValue?: SwitchValue;
  onChange?: (value: SwitchValue) => void;
};

export const Switch: FunctionComponent<SwitchProps> = ({
  label,
  value,
  defaultValue,
  onChange,
  className,
  ...rest
}) => {
  const isControlled = value !== undefined;

  return (
    <div className="flex items-center gap-x-2">
      {label && <span className="text-sm font-semibold text-ink">{label}</span>}
      <AntdSwitch
        className={className}
        checked={isControlled ? value === 1 : undefined}
        defaultChecked={
          !isControlled && defaultValue !== undefined
            ? defaultValue === 1
            : undefined
        }
        onChange={(checked) => onChange?.(checked ? 1 : 0)}
        {...rest}
      />
    </div>
  );
};

export default Switch;
