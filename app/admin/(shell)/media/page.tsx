import type { Metadata } from "next";
import { MediaListClient } from "@/components/admin/media-list-client";

export const metadata: Metadata = {
  title: "Thư viện ảnh | Bún Quê Cô Nga CMS",
  robots: { index: false, follow: false },
};

export default function AdminMediaPage() {
  return <MediaListClient />;
}
