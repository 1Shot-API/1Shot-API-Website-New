/** " | ", " - ", " — " or ": " — a bare hyphen ("Peach-Swap") is part of the name. */
const NAME_SEPARATOR = /\s[|\-—]\s|:\s/;

export function appHost(url: string | undefined): string {
  if (!url) return "";
  try {
    return new URL(url).host;
  } catch {
    return "";
  }
}

/** dApp metadata names are often page titles ("Jumper | Smart App for …"). */
export function appDisplayName(
  name: string | undefined,
  url: string | undefined,
): string {
  const short = (name ?? "").split(NAME_SEPARATOR)[0].trim();
  return short || appHost(url) || "App";
}
