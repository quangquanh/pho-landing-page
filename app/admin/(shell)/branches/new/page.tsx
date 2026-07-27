import type { Metadata } from "next";
import { BranchEditor } from "@/components/admin/branch-editor";

export const metadata: Metadata = {
  title: "Thêm chi nhánh | Bún Quê Cô Nga CMS",
  robots: { index: false, follow: false },
};

export default function NewBranchPage() {
  return <BranchEditor />;
}
