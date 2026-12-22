import { describe, expect, it } from "vitest";
import {
  formatConnectorPayload,
  validateConnectorTarget,
} from "../src/lib/notifications/connectors";

describe("validateConnectorTarget", () => {
  it("validates Slack, Discord, and Email targets", () => {
    expect(
      validateConnectorTarget("slack", "https://hooks.slack.com/services/T00/B00/XXX")
    ).toBe(true);
    expect(validateConnectorTarget("slack", "https://evil.com")).toBe(false);

    expect(
      validateConnectorTarget("discord", "https://discord.com/api/webhooks/12345/abcDEF")
    ).toBe(true);
    expect(validateConnectorTarget("discord", "http://discord.com/api/webhooks/1/a")).toBe(
      false
    );

    expect(validateConnectorTarget("email", "dev@example.com")).toBe(true);
    expect(validateConnectorTarget("email", "not-an-email")).toBe(false);
  });
});

describe("formatConnectorPayload", () => {
  it("formats Discord and Slack payloads", () => {
    const reminder = {
      id: "1",
      type: "pr_failed" as const,
      title: "PR #10 failed",
      message: "Worker error",
      href: "/reviews",
      createdAt: "2026-12-22T00:00:00Z",
    };

    expect(formatConnectorPayload("discord", reminder)).toHaveProperty("content");
    expect(formatConnectorPayload("slack", reminder)).toHaveProperty("text");
    expect(formatConnectorPayload("email", reminder)).toHaveProperty("subject");
  });
});
