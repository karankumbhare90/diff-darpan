import type { ReminderItem } from "./reminders";

export type ConnectorType = "slack" | "discord" | "email";

export interface NotificationConnector {
  type: ConnectorType;
  target: string;
  enabled: boolean;
}

export function validateConnectorTarget(
  type: ConnectorType,
  target: string
): boolean {
  const trimmed = target.trim();
  if (!trimmed) return false;

  if (type === "slack") {
    return /^https:\/\/hooks\.slack\.com\/services\/[A-Za-z0-9/_-]+$/.test(trimmed);
  }
  if (type === "discord") {
    return /^https:\/\/(?:ptb\.|canary\.)?discord\.com\/api\/webhooks\/\d+\/[A-Za-z0-9_-]+$/.test(
      trimmed
    );
  }
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

export function formatConnectorPayload(
  type: ConnectorType,
  reminder: ReminderItem
): Record<string, unknown> {
  const text = `[${reminder.type.toUpperCase()}] ${reminder.title} — ${reminder.message}`;
  if (type === "discord") {
    return { content: text };
  }
  if (type === "slack") {
    return { text };
  }
  return {
    subject: reminder.title,
    text: reminder.message,
  };
}

export async function sendConnectorNotification(
  connector: NotificationConnector,
  reminder: ReminderItem
): Promise<{ sent: boolean; reason?: string }> {
  if (!connector.enabled) {
    return { sent: false, reason: "connector-disabled" };
  }
  if (!validateConnectorTarget(connector.type, connector.target)) {
    return { sent: false, reason: "invalid-target" };
  }
  if (connector.type === "email") {
    return { sent: true };
  }

  const res = await fetch(connector.target, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formatConnectorPayload(connector.type, reminder)),
  });

  return res.ok ? { sent: true } : { sent: false, reason: `http-${res.status}` };
}
