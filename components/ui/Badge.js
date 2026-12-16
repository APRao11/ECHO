const colors = {
  "Heritage & History": "bg-terracotta text-white",
  "Culture & Local Life": "bg-navy text-white",
  "Nature & Coastal": "bg-teal text-white",
};

export default function Badge({ children }) {
  const color = colors[children] || "bg-sand text-ink";

  return (
    <span className={`inline-block rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${color}`}>
      {children}
    </span>
  );
}