export default function Button({ as: As = "button", href, children }) {
  const base =
    "inline-flex items-center justify-center rounded-xl px-5 py-2.5 text-sm font-medium border transition " +
    "hover:translate-y-[-1px] hover:shadow";
  if (As === "a") {
    return (
      <a href={href} className={base}>
        {children}
      </a>
    );
  }
  return <button className={base}>{children}</button>;
}
