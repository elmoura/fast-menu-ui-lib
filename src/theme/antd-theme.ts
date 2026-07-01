import type { ThemeConfig } from "antd";

import { borderRadius, colors, fontFamily } from "./tokens";

export const antdTheme: ThemeConfig = {
  token: {
    colorPrimary: colors.primary,
    colorSuccess: colors.brandAnnotate,
    colorWarning: colors.brandWarn,
    colorError: colors.brandError,
    colorInfo: colors.brandTag,
    colorLink: colors.ink,
    colorBgBase: colors.canvas,
    colorBgContainer: colors.canvas,
    colorBgLayout: colors.surface,
    colorBorder: colors.hairline,
    colorText: colors.ink,
    colorTextSecondary: colors.steel,
    colorTextTertiary: colors.stone,
    colorTextQuaternary: colors.muted,
    borderRadius: parseInt(borderRadius.md, 10),
    borderRadiusLG: parseInt(borderRadius.lg, 10),
    borderRadiusSM: parseInt(borderRadius.sm, 10),
    fontFamily: fontFamily.sans.join(", "),
    controlHeight: 40,
  },
  components: {
    Button: {
      primaryColor: colors.onPrimary,
      colorPrimary: colors.primary,
      colorPrimaryHover: colors.charcoal,
      colorPrimaryActive: colors.charcoal,
      borderRadius: parseInt(borderRadius.full, 10),
      controlHeight: 40,
      fontWeight: 500,
    },
    Input: {
      colorBgContainer: colors.canvas,
      colorBorder: colors.hairline,
      activeBorderColor: colors.brandGreen,
      hoverBorderColor: colors.hairline,
      controlHeight: 40,
      borderRadius: parseInt(borderRadius.md, 10),
    },
    Select: {
      colorBgContainer: colors.canvas,
      colorBorder: colors.hairline,
      controlHeight: 40,
      borderRadius: parseInt(borderRadius.md, 10),
    },
    Switch: {
      colorPrimary: colors.brandGreen,
      colorPrimaryHover: colors.brandGreenDeep,
    },
    Form: {
      labelColor: colors.ink,
      labelFontSize: 14,
    },
  },
};

export { colors, borderRadius, fontFamily } from "./tokens";
