import { Tag, type TagProps } from "antd";
import type { FunctionComponent } from "react";

import { colors } from "../../theme/tokens";

export type StatusTagTone = "blue" | "green" | "red" | "neutral";

export type StatusTagProps = Omit<TagProps, "color" | "children"> & {
  label: string;
  tone: StatusTagTone;
};

const TONE_STYLES: Record<StatusTagTone, { color: string; background: string; border: string }> = {
  blue: { color: colors.brandTag, background: "#eaf1fb", border: colors.brandTag },
  green: { color: colors.brandAnnotate, background: "#e4f9f1", border: colors.brandGreen },
  red: { color: colors.brandError, background: "#fbeaea", border: colors.brandError },
  neutral: { color: colors.steel, background: colors.surface, border: colors.hairline },
};

export const StatusTag: FunctionComponent<StatusTagProps> = ({
  label,
  tone,
  className,
  ...rest
}) => {
  const toneStyle = TONE_STYLES[tone];

  return (
    <Tag
      className={`font-semibold ${className ?? ""}`}
      style={{
        color: toneStyle.color,
        backgroundColor: toneStyle.background,
        borderColor: toneStyle.border,
      }}
      {...rest}
    >
      {label}
    </Tag>
  );
};

export default StatusTag;
