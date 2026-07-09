
export function cls(...parts) {
  return parts.filter(Boolean).join(" ");
}

export function Badge({ tone = "neutral", children }) {
  return <span className={cls("badge", `badge-${tone}`)}>{children}</span>;
}

export function Button({
  children,
  variant = "secondary",
  onClick,
  route,
  setRoute,
  type = "button",
  ariaLabel
}) {
  const handleClick = () => {
    if (route && setRoute) setRoute(route);
    if (onClick) onClick();
  };

  return (
    <button className={cls("btn", `btn-${variant}`)} type={type} onClick={handleClick} aria-label={ariaLabel}>
      {children}
    </button>
  );
}

export function Panel({ title, eyebrow, action, children, className, ariaLabel }) {
  return (
    <section className={cls("panel", className)} aria-label={ariaLabel || title}>
      <div className="panel-head">
        <div>
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h2>{title}</h2>
        </div>
        {action ? <div className="panel-action">{action}</div> : null}
      </div>
      <div className="panel-body">{children}</div>
    </section>
  );
}

export function DataTable({ columns, rows }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column}>{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={`row-${rowIndex}`}>
              {row.map((cell, cellIndex) => (
                <td key={`${rowIndex}-${cellIndex}`} data-label={columns[cellIndex]}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Metrics({ items }) {
  return (
    <div className="metrics">
      {items.map(([label, value]) => (
        <div key={label} className="metric">
          <strong>{value}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
