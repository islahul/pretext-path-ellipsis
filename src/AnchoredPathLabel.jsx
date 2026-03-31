import { useLayoutEffect, useRef, useState } from "react";
import { layoutWithLines, prepareWithSegments } from "@chenglou/pretext";

const ELLIPSIS = "…";
const ANCHOR_RATIO = 0.25;
const LARGE_LAYOUT_WIDTH = 1_000_000;
const BOUNDARY_SCAN_DISTANCE = 12;
const PATH_BOUNDARY_CHARS = new Set(["/", "-", "_"]);
const widthCache = new Map();

function getFontShorthand(element) {
  const style = window.getComputedStyle(element);
  return (
    style.font ||
    `${style.fontStyle} ${style.fontVariant} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`.replace(/\s+/g, " ").trim()
  );
}

function getContentWidth(element) {
  const style = window.getComputedStyle(element);
  const paddingLeft = Number.parseFloat(style.paddingLeft) || 0;
  const paddingRight = Number.parseFloat(style.paddingRight) || 0;
  return Math.max(0, element.clientWidth - paddingLeft - paddingRight);
}

function measureTextWidth(text, font) {
  const cacheKey = `${font}\u0000${text}`;
  const cachedWidth = widthCache.get(cacheKey);

  if (cachedWidth !== undefined) {
    return cachedWidth;
  }

  const prepared = prepareWithSegments(text, font);
  const { lines } = layoutWithLines(prepared, LARGE_LAYOUT_WIDTH, 1);
  const width = lines[0]?.width ?? 0;

  widthCache.set(cacheKey, width);
  return width;
}

function toText(chars) {
  return chars.join("");
}

function findPrefixLength(chars, budget, font) {
  let low = 0;
  let high = chars.length;

  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    const candidateWidth = measureTextWidth(toText(chars.slice(0, mid)), font);

    if (candidateWidth <= budget) {
      low = mid;
    } else {
      high = mid - 1;
    }
  }

  return low;
}

function findSuffixStart(chars, budget, font) {
  let low = 0;
  let high = chars.length;

  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    const candidateWidth = measureTextWidth(toText(chars.slice(chars.length - mid)), font);

    if (candidateWidth <= budget) {
      low = mid;
    } else {
      high = mid - 1;
    }
  }

  return chars.length - low;
}

function pickClosestBoundaryLength(chars, fallbackLength, budget, font) {
  const candidates = new Set([fallbackLength]);
  const floor = Math.max(1, fallbackLength - BOUNDARY_SCAN_DISTANCE);
  const ceiling = Math.min(chars.length - 2, fallbackLength + BOUNDARY_SCAN_DISTANCE);

  for (let index = fallbackLength - 1; index >= floor; index -= 1) {
    if (PATH_BOUNDARY_CHARS.has(chars[index])) {
      candidates.add(index + 1);
    }
  }

  for (let index = fallbackLength; index <= ceiling; index += 1) {
    if (PATH_BOUNDARY_CHARS.has(chars[index])) {
      candidates.add(index + 1);
    }
  }

  let bestLength = fallbackLength;
  let bestDistance = Infinity;

  for (const candidateLength of candidates) {
    const candidateWidth = measureTextWidth(toText(chars.slice(0, candidateLength)), font);

    if (candidateWidth > budget) {
      continue;
    }

    const distance = Math.abs(candidateWidth - budget);

    if (distance < bestDistance || (distance === bestDistance && candidateLength > bestLength)) {
      bestLength = candidateLength;
      bestDistance = distance;
    }
  }

  return bestLength;
}

function pickClosestBoundaryStart(chars, fallbackStart, budget, font) {
  const candidates = new Set([fallbackStart]);
  const floor = Math.max(1, fallbackStart - BOUNDARY_SCAN_DISTANCE);
  const ceiling = Math.min(chars.length - 1, fallbackStart + BOUNDARY_SCAN_DISTANCE);

  for (let index = fallbackStart; index >= floor; index -= 1) {
    if (chars[index] === "/") {
      candidates.add(index);
    }
  }

  for (let index = fallbackStart; index <= ceiling; index += 1) {
    if (chars[index] === "/") {
      candidates.add(index);
    }
  }

  for (let index = fallbackStart; index >= floor; index -= 1) {
    if (PATH_BOUNDARY_CHARS.has(chars[index])) {
      candidates.add(index);
    }
  }

  for (let index = fallbackStart; index <= ceiling; index += 1) {
    if (PATH_BOUNDARY_CHARS.has(chars[index])) {
      candidates.add(index);
    }
  }

  let bestStart = fallbackStart;
  let bestDistance = Infinity;

  for (const candidateStart of candidates) {
    const candidateWidth = measureTextWidth(toText(chars.slice(candidateStart)), font);

    if (candidateWidth > budget) {
      continue;
    }

    const distance = Math.abs(candidateWidth - budget);

    if (distance < bestDistance || (distance === bestDistance && candidateStart < bestStart)) {
      bestStart = candidateStart;
      bestDistance = distance;
    }
  }

  return bestStart;
}

function growPrefixWithinBudget(chars, prefixLength, budget, font) {
  let nextLength = prefixLength;

  while (nextLength < chars.length - 1) {
    const candidateLength = nextLength + 1;
    const candidateWidth = measureTextWidth(toText(chars.slice(0, candidateLength)), font);

    if (candidateWidth > budget) {
      break;
    }

    nextLength = candidateLength;
  }

  return nextLength;
}

function growSuffixWithinBudget(chars, suffixStart, budget, font) {
  let nextStart = suffixStart;

  while (nextStart > 0) {
    const candidateStart = nextStart - 1;
    const candidateWidth = measureTextWidth(toText(chars.slice(candidateStart)), font);

    if (candidateWidth > budget) {
      break;
    }

    nextStart = candidateStart;
  }

  return nextStart;
}

function measureUsedWidth(chars, prefixLength, suffixStart, font, ellipsisWidth) {
  const prefix = toText(chars.slice(0, prefixLength));
  const suffix = toText(chars.slice(suffixStart));

  return {
    prefix,
    prefixWidth: measureTextWidth(prefix, font),
    suffix,
    suffixWidth: measureTextWidth(suffix, font),
    totalWidth: measureTextWidth(prefix, font) + ellipsisWidth + measureTextWidth(suffix, font),
  };
}

function refineSplit(chars, prefixLength, suffixStart, maxWidth, targetPrefixWidth, font, ellipsisWidth) {
  let current = { prefixLength, suffixStart };

  while (true) {
    const currentMetrics = measureUsedWidth(chars, current.prefixLength, current.suffixStart, font, ellipsisWidth);
    const candidates = [];

    if (current.prefixLength + 1 < current.suffixStart) {
      const candidate = {
        prefixLength: current.prefixLength + 1,
        suffixStart: current.suffixStart,
      };
      const metrics = measureUsedWidth(chars, candidate.prefixLength, candidate.suffixStart, font, ellipsisWidth);

      if (metrics.totalWidth <= maxWidth) {
        candidates.push({
          ...candidate,
          metrics,
        });
      }
    }

    if (current.suffixStart - 1 > current.prefixLength) {
      const candidate = {
        prefixLength: current.prefixLength,
        suffixStart: current.suffixStart - 1,
      };
      const metrics = measureUsedWidth(chars, candidate.prefixLength, candidate.suffixStart, font, ellipsisWidth);

      if (metrics.totalWidth <= maxWidth) {
        candidates.push({
          ...candidate,
          metrics,
        });
      }
    }

    if (candidates.length === 0) {
      return current;
    }

    candidates.sort((left, right) => {
      if (right.metrics.totalWidth !== left.metrics.totalWidth) {
        return right.metrics.totalWidth - left.metrics.totalWidth;
      }

      const leftDistance = Math.abs(left.metrics.prefixWidth - targetPrefixWidth);
      const rightDistance = Math.abs(right.metrics.prefixWidth - targetPrefixWidth);

      return leftDistance - rightDistance;
    });

    const bestCandidate = candidates[0];

    if (bestCandidate.metrics.totalWidth <= currentMetrics.totalWidth) {
      return current;
    }

    current = {
      prefixLength: bestCandidate.prefixLength,
      suffixStart: bestCandidate.suffixStart,
    };
  }
}

function computePathLayout(path, maxWidth, font) {
  if (!path || maxWidth <= 0 || !font) {
    return { mode: "full", text: path };
  }

  const fullWidth = measureTextWidth(path, font);
  const singleCharWidth = measureTextWidth("m", font);

  if (fullWidth <= maxWidth) {
    return { mode: "full", text: path };
  }

  const ellipsisWidth = measureTextWidth(ELLIPSIS, font);

  if (ellipsisWidth >= maxWidth) {
    return { mode: "ellipsis-only" };
  }

  const chars = Array.from(path);
  const prefixBoxWidth = maxWidth * ANCHOR_RATIO;
  const suffixBoxWidth = Math.max(0, maxWidth - ellipsisWidth - prefixBoxWidth);

  let prefixLength = pickClosestBoundaryLength(chars, findPrefixLength(chars, prefixBoxWidth, font), prefixBoxWidth, font);
  let suffixStart = pickClosestBoundaryStart(chars, findSuffixStart(chars, suffixBoxWidth, font), suffixBoxWidth, font);

  prefixLength = growPrefixWithinBudget(chars, prefixLength, prefixBoxWidth, font);
  suffixStart = growSuffixWithinBudget(chars, suffixStart, suffixBoxWidth, font);

  if (prefixLength <= 0) {
    prefixLength = 1;
  }

  if (suffixStart >= chars.length) {
    suffixStart = chars.length - 1;
  }

  if (suffixStart <= prefixLength) {
    suffixStart = Math.min(chars.length - 1, prefixLength + 1);
  }

  const refinedSplit = refineSplit(chars, prefixLength, suffixStart, maxWidth, prefixBoxWidth, font, ellipsisWidth);
  const { prefix, prefixWidth, suffix, suffixWidth } = measureUsedWidth(
    chars,
    refinedSplit.prefixLength,
    refinedSplit.suffixStart,
    font,
    ellipsisWidth,
  );
  const availableGap = Math.max(0, maxWidth - prefixWidth - ellipsisWidth - suffixWidth);
  const gapWidth = Math.min(singleCharWidth / 2, availableGap / 2);

  return {
    gapWidth,
    mode: "truncated",
    prefix,
    suffix,
  };
}

export default function AnchoredPathLabel({ className = "", path }) {
  const labelRef = useRef(null);
  const [layoutState, setLayoutState] = useState(() => ({ mode: "full", text: path }));

  useLayoutEffect(() => {
    const element = labelRef.current;

    if (!element) {
      return undefined;
    }

    let disposed = false;

    const recompute = () => {
      if (disposed) {
        return;
      }

      const font = getFontShorthand(element);
      const contentWidth = getContentWidth(element);

      if (!font || contentWidth <= 0) {
        setLayoutState({ mode: "full", text: path });
        return;
      }

      try {
        setLayoutState(computePathLayout(path, contentWidth, font));
      } catch {
        setLayoutState({ mode: "full", text: path });
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      recompute();
    });

    resizeObserver.observe(element);
    recompute();

    document.fonts?.ready.then(() => {
      recompute();
    });

    return () => {
      disposed = true;
      resizeObserver.disconnect();
    };
  }, [path]);

  return (
    <span aria-label={path} className={`path-pill ${className}`.trim()} ref={labelRef} title={path}>
      {layoutState.mode === "truncated" ? (
        <span className="path-pill-inner">
          <span className="path-segment path-prefix">{layoutState.prefix}</span>
          <span className="path-gap" style={{ width: `${layoutState.gapWidth}px` }} />
          <span className="path-ellipsis">{ELLIPSIS}</span>
          <span className="path-gap" style={{ width: `${layoutState.gapWidth}px` }} />
          <span className="path-segment path-suffix">{layoutState.suffix}</span>
        </span>
      ) : layoutState.mode === "ellipsis-only" ? (
        <span className="path-pill-inner">
          <span className="path-ellipsis">{ELLIPSIS}</span>
        </span>
      ) : (
        <span className="path-pill-inner">
          <span className="path-full">{layoutState.text}</span>
        </span>
      )}
    </span>
  );
}
