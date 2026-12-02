import type { Metadata } from "next";
import "./cms.css";

export const metadata: Metadata = {
  title: "CMS | FourPoints Realty",
  robots: { index: false, follow: false },
};

export default function CmsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
