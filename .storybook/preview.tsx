import "../src/index.css";
import { ConfigProvider } from "antd";
import type { Preview } from "@storybook/react";

import { antdTheme } from "../src/theme/antd-theme";

const preview: Preview = {
  decorators: [
    (Story) => (
      <ConfigProvider theme={antdTheme}>
        <div className="bg-surface p-4 font-sans">
          <Story />
        </div>
      </ConfigProvider>
    ),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
  },
};

export default preview;
