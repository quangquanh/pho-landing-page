import type { Metadata } from "next";
import { OrderTrackingContent } from "@/components/commerce/cart-pages";
import SitePage from "@/components/site/site-page";

export const metadata: Metadata = {
  title: "Theo dõi đơn hàng | Bún Quê Cô Nga",
  robots: { index: false, follow: false },
};

type Props = {
  params: Promise<{ orderNumber: string }>;
  searchParams: Promise<{ phone?: string }>;
};

export default async function OrderTrackingPage({ params, searchParams }: Props) {
  const [{ orderNumber }, { phone }] = await Promise.all([params, searchParams]);
  return (
    <SitePage bodyClass="woocommerce-page wp-theme-bundau">
      <OrderTrackingContent
        initialOrderNumber={decodeURIComponent(orderNumber)}
        initialPhone={phone ?? ""}
      />
    </SitePage>
  );
}
