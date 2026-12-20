import React, { useMemo } from 'react';
import katex from 'katex';

interface MathFormulaProps {
  latex: string;
  display?: boolean;
  className?: string;
}

export const MathFormula: React.FC<MathFormulaProps> = ({
  latex,
  display = false,
  className = '',
}) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: display,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return latex;
    }
  }, [latex, display]);

  if (display) {
    return (
      <div
        className={`my-2 overflow-x-auto ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

function renderInlineNodes(text: string, keyPrefix = ''): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  // Matches **bold** (which can contain $math$ or `code`), *italic*, $math$, or `code`
  const regex = /(\*\*[^*]+\*\*|\$[^$]+\$|`[^`]+`|\*[^*\n]+\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(
        <React.Fragment key={`${keyPrefix}t${idx++}`}>
          {text.slice(lastIndex, match.index)}
        </React.Fragment>
      );
    }
    const raw = match[0];
    if (raw.startsWith('**') && raw.endsWith('**')) {
      nodes.push(
        <strong key={`${keyPrefix}b${idx++}`} className="font-semibold text-[#0F172A] dark:text-slate-100">
          {renderInlineNodes(raw.slice(2, -2), `${keyPrefix}b${idx}_`)}
        </strong>
      );
    } else if (raw.startsWith('$') && raw.endsWith('$')) {
      nodes.push(<MathFormula key={`${keyPrefix}m${idx++}`} latex={raw.slice(1, -1)} />);
    } else if (raw.startsWith('`') && raw.endsWith('`')) {
      nodes.push(
        <code
          key={`${keyPrefix}c${idx++}`}
          className="font-mono-tech rounded bg-[#EDF1F7] px-1.5 py-0.5 text-[0.88em] text-[#0052CC] dark:bg-[#192B47] dark:text-[#7CC4FA]"
        >
          {raw.slice(1, -1)}
        </code>
      );
    } else if (raw.startsWith('*') && raw.endsWith('*')) {
      nodes.push(
        <em key={`${keyPrefix}i${idx++}`} className="italic text-[#334155] dark:text-slate-300">
          {renderInlineNodes(raw.slice(1, -1), `${keyPrefix}i${idx}_`)}
        </em>
      );
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(
      <React.Fragment key={`${keyPrefix}e${idx++}`}>
        {text.slice(lastIndex)}
      </React.Fragment>
    );
  }
  return nodes;
}

/**
 * Recursively renders prose containing nested **bold**, *italic*, `code`, and $LaTeX$ cleanly.
 */
export const RichText: React.FC<{ text: string; className?: string }> = ({
  text,
  className = '',
}) => {
  const rendered = useMemo(() => renderInlineNodes(text), [text]);
  return <span className={className}>{rendered}</span>;
};
