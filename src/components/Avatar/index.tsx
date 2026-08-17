import {
  Avatar as AntdAvatar,
  type AvatarProps as AntdAvatarProps,
} from "antd";
import type { FunctionComponent } from "react";

import { borderRadius } from "../../theme/tokens";

export type AvatarShape = "circle" | "square" | "rounded";

export type AvatarProps = Omit<AntdAvatarProps, "shape"> & {
  shape?: AvatarShape;
};

export const Avatar: FunctionComponent<AvatarProps> = ({
  shape = "circle",
  style,
  ...rest
}) => {
  const isRounded = shape === "rounded";

  return (
    <AntdAvatar
      shape={isRounded ? "square" : shape}
      style={isRounded ? { borderRadius: borderRadius.md, ...style } : style}
      {...rest}
    />
  );
};

export default Avatar;
