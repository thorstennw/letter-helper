// Shorter lines are usually meant to end there, as in an address.
const MIN_WRAPPED_LINE_LENGTH = 60;
const LIST_ITEM = /^\s*(?:[•*–-]|\d+[.)])\s/;
const CONTINUES = /^\p{Ll}/u;

/** Joins lines that only ended because the paper did, so that sentences stay whole. */
export function joinWrappedLines(text: string): string {
  return text
    .split("\n")
    .reduce<string[]>((lines, line) => {
      const previous = lines.at(-1);
      const isWrapped =
        previous?.trim() &&
        line.trim() &&
        !LIST_ITEM.test(line) &&
        (previous.length >= MIN_WRAPPED_LINE_LENGTH || CONTINUES.test(line));
      if (isWrapped) lines[lines.length - 1] = `${previous} ${line}`;
      else lines.push(line);
      return lines;
    }, [])
    .join("\n");
}
