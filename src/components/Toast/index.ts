import { message } from "antd";

export type ToastType = "success" | "error" | "warning" | "info";

export type ShowToastOptions = {
  type: ToastType;
  message: string;
  duration?: number;
};

export function showToast({ type, message: content, duration }: ShowToastOptions): void {
  message[type](content, duration);
}
