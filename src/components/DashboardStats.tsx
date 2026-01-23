type StatItem = {
  label: string;
  value: string | number;
  icon?: "file" | "chat" | "heart" | "clock";
};

type Props = {
  items: StatItem[];
};

export default function DashboardStats({ items }: Props) {
  return (
    <div className="stats">
      {items.map((it) => (
        <div key={it.label} className="stat">
          <div className="stat__top">
            <span className="stat__label">{it.label}</span>
            <span className="stat__icon" aria-hidden>
              {renderIcon(it.icon)}
            </span>
          </div>

          <strong className="stat__value">{it.value}</strong>
        </div>
      ))}
    </div>
  );
}

function renderIcon(icon?: StatItem["icon"]) {
  switch (icon) {
    case "file":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path
            d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-6Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path d="M14 2v6h6" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "chat":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path
            d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
      );
    case "heart":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 21s-7-4.4-9.4-8.5C.6 9 2.6 5.5 6.3 5.1c1.7-.2 3.3.6 4.3 2 1-1.4 2.6-2.2 4.3-2 3.7.4 5.7 3.9 3.7 7.4C19 16.6 12 21 12 21Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
      );
    case "clock":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 22a10 10 0 1 0-10-10 10 10 0 0 0 10 10Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    default:
      return null;
  }
}
