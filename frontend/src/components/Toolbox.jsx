import React, { useState } from 'react';

export default function Toolbox({ toolbox = [] }) {
  const [pinned, setPinned] = useState(null);

  return (
    <section className="section reveal">
      <p className="mono label">// the toolbox</p>
      <h2>My engineering stack</h2>
      <div className="toolbox toolbox-matrix">
        {toolbox.map((group, groupIdx) => {
          const items = (group.items || '')
            .split('·')
            .map((s) => s.trim())
            .filter(Boolean);
          const idxLabel = String(groupIdx + 1).padStart(2, '0');

          return (
            <div key={group.category} className="toolbox-card">
              <div className="toolbox-head">
                <span className="mono toolbox-index">{idxLabel}</span>
                <h3 className="mono">{group.category}</h3>
                <span className="mono toolbox-count">{items.length}</span>
              </div>
              <div className="toolbox-chips">
                {items.map((item, itemIdx) => {
                  const key = `${group.category}:${item}`;
                  const isPinned = pinned === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      className={`toolbox-chip mono${isPinned ? ' is-pinned' : ''}`}
                      style={{ '--i': groupIdx * 4 + itemIdx }}
                      aria-pressed={isPinned}
                      onClick={() => setPinned(isPinned ? null : key)}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
