import {
  Checkbox as AntdCheckbox,
  type CheckboxProps as AntdCheckboxProps,
} from "antd";
import type { FunctionComponent } from "react";

export type CheckboxProps = AntdCheckboxProps;

export const Checkbox: FunctionComponent<CheckboxProps> = ({ ...rest }) => {
  return <AntdCheckbox {...rest} />;
};

export default Checkbox;
