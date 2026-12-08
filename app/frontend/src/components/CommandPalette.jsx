import React, { useEffect, useMemo, useRef, useState } from "react";
import { Search, CornerDownLeft } from "lucide-react";

// Cmd/Ctrl+K launcher. `actions`: [{ id, label, hint?, group, Icon?, run }]
export default function CommandPalette({ open, onClose, actions }) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const returnFocusRef = useRef(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter((a) => `${a.label} ${a.group} ${a.hint || ""}`.toLowerCase().includes(q));
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      returnFocusRef.current = document.activeElement;
      setQuery("");
      setIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (returnFocusRef.current instanceof HTMLElement) {
      returnFocusRef.current.focus?.();
      returnFocusRef.current = null;
    }
  }, [open]);

  useEffect(() => setIndex(0), [query]);

  useEffect(() => {
    listRef.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [index, results]);

  if (!open) return null;

  const runAt = (i) => {
    const action = results[i];
    if (!action) return;
    onClose();
    action.run();
  };

  const onKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setIndex((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setIndex((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      runAt(index);
    }
  };

  let lastGroup = null;

  return (
    <div className="palette-backdrop" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="palette" role="dialog" aria-modal="true" aria-label="Command palette" onKeyDown={onKeyDown}>
        <div className="palette-input">
          <Search size={18} aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a tool, open a chat, change theme"
            aria-label="Search commands"
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-list"
            aria-activedescendant={results[index] ? `palette-opt-${results[index].id}` : undefined}
          />
        </div>
        <ul className="palette-list" id="palette-list" role="listbox" ref={listRef}>
          {results.length === 0 && <li className="palette-empty">No match for &ldquo;{query}&rdquo;. Try a tool name like Images or Models.</li>}
          {results.map((a, i) => {
            const header = a.group !== lastGroup ? a.group : null;
            lastGroup = a.group;
            const Icon = a.Icon;
            return (
              <React.Fragment key={a.id}>
                {header && <li className="palette-group" role="presentation">{header}</li>}
                <li
                  id={`palette-opt-${a.id}`}
                  role="option"
                  aria-selected={i === index}
                  className={`palette-item ${i === index ? "selected" : ""}`}
                  onMouseMove={() => setIndex(i)}
                  onClick={() => runAt(i)}
                >
                  {Icon && <Icon size={17} aria-hidden="true" />}
                  <span className="palette-label">{a.label}</span>
                  {a.hint && <span className="palette-hint">{a.hint}</span>}
                  {i === index && <CornerDownLeft size={14} className="palette-enter" aria-hidden="true" />}
                </li>
              </React.Fragment>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
