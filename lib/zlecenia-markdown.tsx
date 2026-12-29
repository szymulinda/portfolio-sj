import type { ReactNode } from "react";

type ListEntry = {
  text: string;
  children: { ordered: boolean; items: string[] } | null;
};

function isSafeHref(raw: string): boolean {
  const href = raw.trim();
  return (
    href.startsWith("https://") ||
    href.startsWith("http://") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("/") ||
    href.startsWith("#")
  );
}

/** Parses **bold** and [label](url) into React nodes without dangerouslySetInnerHTML. */
export function renderInlineMarkdown(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const tokenRegex = /(\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    if (match[2] !== undefined) {
      nodes.push(
        <strong key={`b-${key++}`} className="zlecenia-md-strong">
          {renderInlineMarkdown(match[2])}
        </strong>,
      );
    } else if (match[3] !== undefined && match[4] !== undefined) {
      const label = match[3];
      const href = match[4].trim();
      if (isSafeHref(href)) {
        const isExternal =
          href.startsWith("https://") || href.startsWith("http://");
        nodes.push(
          <a
            key={`a-${key++}`}
            href={href}
            className="zlecenia-md-link"
            {...(isExternal
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            {renderInlineMarkdown(label)}
          </a>,
        );
      } else {
        nodes.push(label);
      }
    }

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

function isTableSeparatorLine(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed.includes("|")) return false;
  const cells = splitTableRow(trimmed);
  return (
    cells.length > 0 && cells.every((cell) => /^:?-{3,}:?$/.test(cell.trim()))
  );
}

function splitTableRow(line: string): string[] {
  let trimmed = line.trim();
  if (trimmed.startsWith("|")) trimmed = trimmed.slice(1);
  if (trimmed.endsWith("|")) trimmed = trimmed.slice(0, -1);
  return trimmed.split("|").map((cell) => cell.trim());
}

function isTopOrderedLine(line: string): boolean {
  return /^\d+\.\s+/.test(line);
}

function isTopUnorderedLine(line: string): boolean {
  return /^[-*]\s+/.test(line);
}

function isIndentedOrderedLine(line: string): boolean {
  return /^ {2,}\d+\.\s+/.test(line);
}

function isIndentedUnorderedLine(line: string): boolean {
  return /^ {2,}[-*]\s+/.test(line);
}

function isBlockStart(lines: string[], idx: number): boolean {
  const line = lines[idx];
  if (!line.trim()) return true;
  if (/^#{1,3}\s+/.test(line)) return true;
  if (/^>\s?/.test(line)) return true;
  if (isTopOrderedLine(line) || isTopUnorderedLine(line)) return true;
  if (
    line.includes("|") &&
    idx + 1 < lines.length &&
    isTableSeparatorLine(lines[idx + 1])
  ) {
    return true;
  }
  return false;
}

export function renderWarunkiMarkdown(markdown: string): ReactNode[] {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  let blockKey = 0;

  while (i < lines.length) {
    const raw = lines[i];
    const trimmed = raw.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    // Headings: ###, ##, #
    if (raw.startsWith("### ")) {
      blocks.push(
        <h3 key={`h3-${blockKey++}`} className="zlecenia-md-h3">
          {renderInlineMarkdown(raw.slice(4).trim())}
        </h3>,
      );
      i += 1;
      continue;
    }

    if (raw.startsWith("## ")) {
      blocks.push(
        <h2 key={`h2-${blockKey++}`} className="zlecenia-md-h2">
          {renderInlineMarkdown(raw.slice(3).trim())}
        </h2>,
      );
      i += 1;
      continue;
    }

    if (raw.startsWith("# ")) {
      blocks.push(
        <h2 key={`h1-${blockKey++}`} className="zlecenia-md-h1">
          {renderInlineMarkdown(raw.slice(2).trim())}
        </h2>,
      );
      i += 1;
      continue;
    }

    // Blockquote: > ...
    if (/^>\s?/.test(raw)) {
      const quoteParagraphs: string[][] = [[]];
      while (i < lines.length && /^>\s?/.test(lines[i])) {
        const inner = lines[i].replace(/^>\s?/, "").trim();
        if (!inner) {
          if (quoteParagraphs[quoteParagraphs.length - 1].length > 0) {
            quoteParagraphs.push([]);
          }
        } else {
          quoteParagraphs[quoteParagraphs.length - 1].push(inner);
        }
        i += 1;
      }

      const nonEmpty = quoteParagraphs.filter((p) => p.length > 0);
      blocks.push(
        <blockquote key={`q-${blockKey++}`} className="zlecenia-md-quote">
          {nonEmpty.map((pLines, pIdx) => (
            <p key={pIdx}>{renderInlineMarkdown(pLines.join(" "))}</p>
          ))}
        </blockquote>,
      );
      continue;
    }

    // Pipe table: header | separator | rows
    if (
      raw.includes("|") &&
      i + 1 < lines.length &&
      isTableSeparatorLine(lines[i + 1])
    ) {
      const headerCells = splitTableRow(raw);
      i += 2; // skip header + separator
      const bodyRows: string[][] = [];
      while (
        i < lines.length &&
        lines[i].trim() !== "" &&
        lines[i].includes("|")
      ) {
        bodyRows.push(splitTableRow(lines[i]));
        i += 1;
      }

      blocks.push(
        <div key={`tbl-${blockKey++}`} className="zlecenia-md-table-wrap">
          <table className="zlecenia-md-table">
            <thead>
              <tr>
                {headerCells.map((cell, cIdx) => (
                  <th key={cIdx}>{renderInlineMarkdown(cell)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {bodyRows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {headerCells.map((_, cIdx) => (
                    <td key={cIdx}>{renderInlineMarkdown(row[cIdx] ?? "")}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>,
      );
      continue;
    }

    // Ordered list with optional indented sub-items (e.g. 4 spaces + "1. " or "- ")
    if (isTopOrderedLine(raw)) {
      const startMatch = raw.match(/^(\d+)\.\s+/);
      const startNum = startMatch ? Number(startMatch[1]) : 1;
      const entries: ListEntry[] = [];

      while (i < lines.length) {
        const line = lines[i];
        if (isTopOrderedLine(line)) {
          entries.push({
            text: line.replace(/^\d+\.\s+/, "").trim(),
            children: null,
          });
          i += 1;
        } else if (
          entries.length > 0 &&
          (isIndentedOrderedLine(line) || isIndentedUnorderedLine(line))
        ) {
          const orderedSub = isIndentedOrderedLine(line);
          const subText = orderedSub
            ? line.replace(/^ {2,}\d+\.\s+/, "").trim()
            : line.replace(/^ {2,}[-*]\s+/, "").trim();
          const current = entries[entries.length - 1];
          if (!current.children) {
            current.children = { ordered: orderedSub, items: [] };
          }
          current.children.items.push(subText);
          i += 1;
        } else if (
          entries.length > 0 &&
          /^ {2,}\S/.test(line) &&
          !isTopOrderedLine(line)
        ) {
          const current = entries[entries.length - 1];
          if (current.children && current.children.items.length > 0) {
            const lastSubIdx = current.children.items.length - 1;
            current.children.items[lastSubIdx] += ` ${line.trim()}`;
          } else {
            current.text += ` ${line.trim()}`;
          }
          i += 1;
        } else if (
          line.trim() === "" &&
          i + 1 < lines.length &&
          (isTopOrderedLine(lines[i + 1]) ||
            isIndentedOrderedLine(lines[i + 1]) ||
            isIndentedUnorderedLine(lines[i + 1]))
        ) {
          i += 1;
        } else {
          break;
        }
      }

      blocks.push(
        <ol
          key={`ol-${blockKey++}`}
          start={startNum !== 1 ? startNum : undefined}
          className="zlecenia-md-ol"
        >
          {entries.map((entry, eIdx) => (
            <li key={eIdx} className="zlecenia-md-li">
              <span>{renderInlineMarkdown(entry.text)}</span>
              {entry.children ? (
                entry.children.ordered ? (
                  <ol className="zlecenia-md-ol">
                    {entry.children.items.map((sub, sIdx) => (
                      <li key={sIdx} className="zlecenia-md-li">
                        {renderInlineMarkdown(sub)}
                      </li>
                    ))}
                  </ol>
                ) : (
                  <ul className="zlecenia-md-ul">
                    {entry.children.items.map((sub, sIdx) => (
                      <li key={sIdx} className="zlecenia-md-li">
                        {renderInlineMarkdown(sub)}
                      </li>
                    ))}
                  </ul>
                )
              ) : null}
            </li>
          ))}
        </ol>,
      );
      continue;
    }

    // Unordered list
    if (isTopUnorderedLine(raw)) {
      const entries: ListEntry[] = [];
      while (i < lines.length) {
        const line = lines[i];
        if (isTopUnorderedLine(line)) {
          entries.push({
            text: line.replace(/^[-*]\s+/, "").trim(),
            children: null,
          });
          i += 1;
        } else if (
          entries.length > 0 &&
          (isIndentedUnorderedLine(line) || isIndentedOrderedLine(line))
        ) {
          const orderedSub = isIndentedOrderedLine(line);
          const subText = orderedSub
            ? line.replace(/^ {2,}\d+\.\s+/, "").trim()
            : line.replace(/^ {2,}[-*]\s+/, "").trim();
          const current = entries[entries.length - 1];
          if (!current.children) {
            current.children = { ordered: orderedSub, items: [] };
          }
          current.children.items.push(subText);
          i += 1;
        } else {
          break;
        }
      }

      blocks.push(
        <ul key={`ul-${blockKey++}`} className="zlecenia-md-ul">
          {entries.map((entry, eIdx) => (
            <li key={eIdx} className="zlecenia-md-li">
              <span>{renderInlineMarkdown(entry.text)}</span>
              {entry.children ? (
                entry.children.ordered ? (
                  <ol className="zlecenia-md-ol">
                    {entry.children.items.map((sub, sIdx) => (
                      <li key={sIdx} className="zlecenia-md-li">
                        {renderInlineMarkdown(sub)}
                      </li>
                    ))}
                  </ol>
                ) : (
                  <ul className="zlecenia-md-ul">
                    {entry.children.items.map((sub, sIdx) => (
                      <li key={sIdx} className="zlecenia-md-li">
                        {renderInlineMarkdown(sub)}
                      </li>
                    ))}
                  </ul>
                )
              ) : null}
            </li>
          ))}
        </ul>,
      );
      continue;
    }

    // Standard paragraph
    const paraLines: string[] = [];
    while (i < lines.length && !isBlockStart(lines, i)) {
      paraLines.push(lines[i].trim());
      i += 1;
    }

    if (paraLines.length > 0) {
      blocks.push(
        <p key={`p-${blockKey++}`} className="zlecenia-md-p">
          {renderInlineMarkdown(paraLines.join(" "))}
        </p>,
      );
    } else {
      i += 1;
    }
  }

  return blocks;
}
