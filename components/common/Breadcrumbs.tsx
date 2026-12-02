import Link from "next/link";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav
      aria-label="Breadcrumb"
      style={{ fontSize: "14px", color: "#A89B8E", marginBottom: "24px" }}
    >
      {items.map((item, idx) => (
        <span key={`${item.label}-${idx}`}>
          {idx > 0 && " / "}
          {item.href ? (
            <Link href={item.href} style={{ color: "#A89B8E" }}>
              {item.label}
            </Link>
          ) : (
            <span style={{ color: "#EFE8E0" }}>{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
