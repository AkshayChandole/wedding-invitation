import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "व्यवस्थापक | संकेत ♥ सलोनी",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-svh bg-parchment text-brown">{children}</div>;
}
