import type { ReactNode } from "react";
import { AdminShell, TabHeading } from "@dem-ui/core";

const ITEMS = [
  { name: "Beers", href: "/admin/beers" },
  { name: "Posts", href: "/admin/posts" },
];

// `pathname` comes from the project's router, such as `usePathname()` in Next.js.
export function AdminLayout({ pathname, children }: { pathname: string; children: ReactNode }) {
  return (
    <AdminShell sidebar={{ items: ITEMS, pathname, logo: "Acme" }} header={{ title: "Admin" }}>
      <TabHeading title="Beers" subtitle="Everything on tap" buttonLabel="New beer" buttonHref="/admin/beers/new" />
      {children}
    </AdminShell>
  );
}
