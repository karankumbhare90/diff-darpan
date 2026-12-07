import crypto from "node:crypto";
import { describe, expect, it } from "vitest";
import {
  isReviewablePullRequestAction,
  verifyGitHubSignature,
} from "../src/lib/github/webhooks";

describe("verifyGitHubSignature", () => {
  const secret = "test-webhook-secret";
  const body = JSON.stringify({ action: "opened" });
  const validSig =
    "sha256=" +
    crypto.createHmac("sha256", secret).update(body, "utf8").digest("hex");

  it("accepts a valid sha256 HMAC signature", () => {
    expect(verifyGitHubSignature(body, validSig, secret)).toBe(true);
  });

  it("rejects invalid, missing, or mismatched signatures", () => {
    expect(verifyGitHubSignature(body, "sha256=deadbeef", secret)).toBe(false);
    expect(verifyGitHubSignature(body, null, secret)).toBe(false);
    expect(verifyGitHubSignature(body, validSig, undefined)).toBe(false);
    expect(verifyGitHubSignature(body, "md5=1234", secret)).toBe(false);
  });
});

describe("isReviewablePullRequestAction", () => {
  it("accepts opened, synchronize, reopened, and ready_for_review", () => {
    expect(isReviewablePullRequestAction("pull_request", "opened")).toBe(true);
    expect(isReviewablePullRequestAction("pull_request", "synchronize")).toBe(true);
    expect(isReviewablePullRequestAction("pull_request", "reopened")).toBe(true);
    expect(isReviewablePullRequestAction("pull_request", "ready_for_review")).toBe(true);
  });

  it("ignores non-PR events and closed/labeled actions", () => {
    expect(isReviewablePullRequestAction("push", "opened")).toBe(false);
    expect(isReviewablePullRequestAction("pull_request", "closed")).toBe(false);
    expect(isReviewablePullRequestAction("pull_request", "labeled")).toBe(false);
  });
});
