export interface CompanyNameParts {
  prefix: string;
  primary: string;
  secondary: string;
}

export function getCompanyNameParts(name: string): CompanyNameParts {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const hasPrefix = words.length > 1 && words[0].endsWith(".");
  const prefix = hasPrefix ? words[0] : "";
  const [primary = name, ...secondaryWords] = hasPrefix
    ? words.slice(1)
    : words;

  return {
    prefix,
    primary,
    secondary: secondaryWords.join(" "),
  };
}
