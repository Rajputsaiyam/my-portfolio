import React, { useState } from 'react';

export default function SchematicDiagram({ schematic }) {
  const [selectedId, setSelectedId] = useState(null);

  if (!schematic) return null;

  const activeNode = schematic.nodes?.find((n) => n.id === selectedId);

  return (
    <figure className="schematic">
      <svg viewBox="0 0 640 300" role="img" aria-label={schematic.ariaLabel}>
        {schematic.nodes?.map((node) => {
          const isSelected = selectedId === node.id;
          const cx = node.x + node.width / 2;
          const titleY = node.y + (node.height >= 80 ? 35 : 30);
          const subY = node.y + (node.height >= 80 ? 55 : 50);

          return (
            <g
              key={node.id}
              className={`svg-node${isSelected ? ' selected' : ''}`}
              tabIndex={0}
              role="button"
              aria-pressed={isSelected}
              aria-label={`${node.title}: ${node.subtitle}. Click for architecture details.`}
              onClick={() => setSelectedId((prev) => (prev === node.id ? null : node.id))}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedId((prev) => (prev === node.id ? null : node.id));
                }
              }}
            >
              <rect
                x={node.x}
                y={node.y}
                width={node.width}
                height={node.height}
                className={`node${node.accent ? ' accent-node' : ''}`}
              />
              <text x={cx} y={titleY} className="node-t">
                {node.title}
              </text>
              <text x={cx} y={subY} className="node-s">
                {node.subtitle}
              </text>
            </g>
          );
        })}

        {schematic.wires?.map((wire, idx) => (
          <path key={idx} d={wire.path} className="wire" />
        ))}

        {schematic.wires?.map((wire, idx) => (
          <circle key={`pulse-${idx}`} r="4" className="pulse">
            <animateMotion dur={wire.dur} repeatCount="indefinite" path={wire.path} />
          </circle>
        ))}
      </svg>

      <figcaption className="mono">
        {activeNode ? (
          <span className="node-detail">
            <strong className="accent">[{activeNode.title}]</strong> {activeNode.detail}
          </span>
        ) : (
          schematic.caption
        )}
      </figcaption>
    </figure>
  );
}
