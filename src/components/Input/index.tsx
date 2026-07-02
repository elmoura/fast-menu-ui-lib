import { Input as AntdInput, type InputProps as AntdInputProps } from "antd";
import type { FunctionComponent } from "react";

export type InputProps = AntdInputProps & {
  label?: string;
  password?: boolean;
};

export const Input: FunctionComponent<InputProps> = ({
  label,
  id,
  name,
  className,
  password,
  ...rest
}) => {
  const inputId = id ?? name;
  const InputComponent = password ? AntdInput.Password : AntdInput;

  return (
    <div className="flex w-full flex-col">
      {label && (
        <label
          htmlFor={inputId}
          className="pb-2 text-sm font-semibold text-ink"
        >
          {label}
        </label>
      )}
      <InputComponent
        id={inputId}
        name={name}
        className={`border-hairline bg-canvas px-3 py-2 text-sm ${className ?? ""}`}
        {...rest}
      />
    </div>
  );
};

export default Input;
