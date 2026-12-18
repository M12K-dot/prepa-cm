// Journal structuré : une ligne JSON par événement sur la sortie standard (lue par Vercel, Logtail, Datadog…).
// Jamais de donnée personnelle : clés sensibles retirées, numéros et e-mails masqués dans les textes.

type Level = "info" | "warn" | "error";
type Fields = Record<string, unknown>;

const SENSITIVE_KEY = /phone|email|password|token|secret|otp|authorization|cookie/i;
const E164 = /\+?\d{9,15}/g;
const EMAIL = /[^\s@"]+@[^\s@"]+/g;

export function redact(value: unknown, depth = 0): unknown {
  if (typeof value === "string") return value.replace(EMAIL, "[email]").replace(E164, "[phone]").slice(0, 500);
  if (value instanceof Error) return { name: value.name, message: redact(value.message, depth) };
  if (Array.isArray(value)) return depth > 3 ? "[…]" : value.slice(0, 20).map((v) => redact(v, depth + 1));
  if (value && typeof value === "object") {
    if (depth > 3) return "[…]";
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, SENSITIVE_KEY.test(k) ? "[redacted]" : redact(v, depth + 1)]));
  }
  return value;
}

function write(level: Level, event: string, fields: Fields = {}): void {
  const line = JSON.stringify({ t: new Date().toISOString(), level, event, ...(redact(fields) as Fields) });
  if (level === "error") process.stderr.write(line + "\n");
  else process.stdout.write(line + "\n");
}

export const log = {
  info: (event: string, fields?: Fields) => write("info", event, fields),
  warn: (event: string, fields?: Fields) => write("warn", event, fields),
  error: (event: string, fields?: Fields) => write("error", event, fields),
};
