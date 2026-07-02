import {
  Button as AntdButton,
  type ButtonProps as AntdButtonProps,
} from "antd";
import type { FunctionComponent, ReactNode } from "react";

export type ButtonProps = AntdButtonProps & {
  children?: ReactNode;
};

export const Button: FunctionComponent<ButtonProps> = ({
  className,
  children,
  type = "primary",
  ...rest
}) => {
  return (
    <AntdButton
      type={type}
      className={`font-semibold ${className ?? ""}`}
      {...rest}
    >
      {children}
    </AntdButton>
  );
};

export default Button;
