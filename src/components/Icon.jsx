export default function Icon({ children, label }) {
  return <span className="icon" aria-label={label}>{children}</span>;
}
