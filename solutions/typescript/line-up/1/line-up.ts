const order = new Intl.PluralRules("en-US", { type: "ordinal" });

const suffixes = new Map(
  [
  ["one", "st"],
  ["two", "nd"],
  ["few", "rd"],
  ["other", "th"]
  ]
  );

export function format(name: string, position: number) {
  const ordinal = order.select(position);
  const suffix = suffixes.get(ordinal);
  return `${name}, you are the ${position}${suffix} customer we serve today. Thank you!`
};
