import React from 'react';

export default function Toolbox({ toolbox = [] }) {
  return (
    <section className="section reveal">
      <p className="mono label">// the toolbox</p>
      <h2>My engineering stack</h2>
      <div className="toolbox">
        {toolbox.map((group) => (
          <div key={group.category}>
            <h3 className="mono">{group.category}</h3>
            <p>{group.items}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
