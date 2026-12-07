export interface RedactionResult {
  redactedCode: string;
  redactionCount: number;
}

const SECRET_ASSIGNMENT_REGEX =
  /(\b[A-Z0-9_]*(?:KEY|TOKEN|SECRET|PASSWORD)\b\s*[:=]\s*)(["'`])([^"'`\r\n]+)\2/gi;

export function redactSecrets(code: string): RedactionResult {
  let redactionCount = 0;

  const redactedCode = code.replace(
    SECRET_ASSIGNMENT_REGEX,
    (_match, prefix: string, quote: string) => {
      redactionCount += 1;
      return `${prefix}${quote}[REDACTED]${quote}`;
    }
  );

  return { redactedCode, redactionCount };
}
