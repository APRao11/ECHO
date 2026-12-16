import Link from "next/link";

const styles = {
  primary: "bg-sand text-ink hover:bg-terracotta hover:text-white",
  secondary: "bg-sea text-cream hover:bg-teal",
  outline: "border border-sand text-navy hover:bg-sand",
};

export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  type = "button",
  className = "",
}) {
  const classes = `inline-block rounded-md px-6 py-2.5 text-sm font-bold uppercase tracking-wider transition-colors ${styles[variant]} ${className}`;

  // If we get an href, it is a link to another page
  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  // Otherwise it is a normal button
  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}