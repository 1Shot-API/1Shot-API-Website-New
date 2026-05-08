const WIDTH = 78;

export function section(title: string): void {
  const line = "=".repeat(WIDTH);
  console.log(`\n${line}\n${title}\n${line}`);
}

/** Short titled block with horizontal rules above and below */
export function subBanner(title: string): void {
  const line = "-".repeat(WIDTH);
  console.log(`\n${line}\n${title}\n${line}`);
}

export function labeledLine(
  label: string,
  value: string,
  indent = "  ",
  labelWidth = 28,
): void {
  const prefix =
    label.length <= labelWidth ? label.padEnd(labelWidth) : `${label} `;
  console.log(`${indent}${prefix}${value}`);
}

export function printJsonBlock(title: string, value: unknown): void {
  console.log(`${title}`);
  console.log(JSON.stringify(value, null, 2));
}

export function relayStatusLabel(code: number): string {
  switch (code) {
    case 100:
      return "Pending";
    case 110:
      return "Submitted";
    case 200:
      return "Confirmed";
    case 400:
      return "Rejected";
    case 500:
      return "Reverted";
    default:
      return "Unknown";
  }
}

export function taskIdAbbrev(id: string): string {
  if (id.length <= 22) {
    return id;
  }
  return `${id.slice(0, 12)}…${id.slice(-8)}`;
}

export function logPollLine(
  taskId: string,
  statusCode: number,
  hash?: string,
  roleLabel?: string,
): void {
  const hidBase = taskIdAbbrev(taskId);
  const hid = roleLabel != null ? `${roleLabel} · ${hidBase}` : hidBase;
  const lbl = relayStatusLabel(statusCode);
  let suffix = `${lbl} (${statusCode})`;
  if (hash != null && hash.length > 0) {
    suffix += ` · ${hash.slice(0, 10)}…${hash.slice(-6)}`;
  }
  labeledLine(hid, suffix, "  ");
}
