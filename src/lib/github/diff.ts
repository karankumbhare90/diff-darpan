export interface DiffHunk {
  oldStart: number;
  oldLines: number;
  newStart: number;
  newLines: number;
  addedLines: number[];
}

export interface ParsedDiffFile {
  filePath: string;
  hunks: DiffHunk[];
  addedLines: Set<number>;
}

const REVIEWABLE_EXTENSIONS = new Set([".tsx", ".jsx", ".ts", ".js"]);
const LOCKFILES = new Set([
  "package-lock.json",
  "yarn.lock",
  "pnpm-lock.yaml",
  "bun.lockb",
]);
const SKIPPED_SEGMENTS = ["node_modules/", ".next/", "dist/", "build/", "out/"];

export function shouldReviewFile(
  filePath: string,
  content?: string
): { reviewable: boolean; reason?: string } {
  const normalized = filePath.replace(/\\/g, "/");
  const baseName = normalized.split("/").pop() ?? normalized;

  if (LOCKFILES.has(baseName)) {
    return { reviewable: false, reason: "lockfile" };
  }
  if (SKIPPED_SEGMENTS.some((seg) => normalized.includes(seg))) {
    return { reviewable: false, reason: "build-or-vendor" };
  }
  if (normalized.endsWith(".snap")) {
    return { reviewable: false, reason: "snapshot" };
  }
  if (normalized.endsWith(".min.js") || normalized.endsWith(".min.ts")) {
    return { reviewable: false, reason: "minified" };
  }

  const extMatch = normalized.match(/\.[a-zA-Z0-9]+$/);
  const ext = extMatch ? extMatch[0].toLowerCase() : "";
  if (!REVIEWABLE_EXTENSIONS.has(ext)) {
    return { reviewable: false, reason: "unsupported-extension" };
  }

  if (content && /^\/\/\s*@generated\b/m.test(content.slice(0, 500))) {
    return { reviewable: false, reason: "generated-file" };
  }

  return { reviewable: true };
}

export function parseUnifiedDiff(diffText: string): ParsedDiffFile[] {
  const files: ParsedDiffFile[] = [];
  let currentFile: ParsedDiffFile | null = null;
  let currentNewLine = 0;
  let inHunk = false;

  for (const line of diffText.split(/\r?\n/)) {
    if (line.startsWith("+++ b/")) {
      const filePath = line.slice(6).trim();
      currentFile = {
        filePath,
        hunks: [],
        addedLines: new Set<number>(),
      };
      files.push(currentFile);
      inHunk = false;
      continue;
    }

    if (line.startsWith("+++ /dev/null")) {
      currentFile = null;
      inHunk = false;
      continue;
    }

    const hunkMatch = line.match(/^@@ -(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/);
    if (hunkMatch && currentFile) {
      const oldStart = Number.parseInt(hunkMatch[1], 10);
      const oldLines = hunkMatch[2] ? Number.parseInt(hunkMatch[2], 10) : 1;
      const newStart = Number.parseInt(hunkMatch[3], 10);
      const newLines = hunkMatch[4] ? Number.parseInt(hunkMatch[4], 10) : 1;

      currentFile.hunks.push({
        oldStart,
        oldLines,
        newStart,
        newLines,
        addedLines: [],
      });
      currentNewLine = newStart;
      inHunk = true;
      continue;
    }

    if (!inHunk || !currentFile) continue;

    if (line.startsWith("+") && !line.startsWith("+++")) {
      const hunk = currentFile.hunks[currentFile.hunks.length - 1];
      hunk.addedLines.push(currentNewLine);
      currentFile.addedLines.add(currentNewLine);
      currentNewLine += 1;
    } else if (line.startsWith("-") && !line.startsWith("---")) {
      // Deleted line: does not advance new line counter
    } else if (line.startsWith(" ") || line === "") {
      currentNewLine += 1;
    }
  }

  return files;
}
