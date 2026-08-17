import {
  Drawer as AntdDrawer,
  type DrawerProps as AntdDrawerProps,
} from "antd";
import type { FunctionComponent } from "react";

export type DrawerProps = AntdDrawerProps;

export const Drawer: FunctionComponent<DrawerProps> = ({ ...rest }) => {
  return <AntdDrawer {...rest} />;
};

export default Drawer;
