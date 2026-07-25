ALTER TABLE "Product" ADD COLUMN "stock" INTEGER NOT NULL DEFAULT 100;
ALTER TABLE "Product" ADD COLUMN "trackInventory" BOOLEAN NOT NULL DEFAULT true;

ALTER TABLE "Branch" ADD COLUMN "capacity" INTEGER NOT NULL DEFAULT 60;
ALTER TABLE "Branch" ADD COLUMN "slotMinutes" INTEGER NOT NULL DEFAULT 30;
ALTER TABLE "Branch" ADD COLUMN "openingTime" TEXT NOT NULL DEFAULT '10:00';
ALTER TABLE "Branch" ADD COLUMN "closingTime" TEXT NOT NULL DEFAULT '22:00';

ALTER TABLE "Reservation" ADD COLUMN "branchId" INTEGER REFERENCES "Branch"("id") ON DELETE SET NULL;
CREATE INDEX "Reservation_branchId_reservationDate_reservationTime_idx"
ON "Reservation"("branchId", "reservationDate", "reservationTime");

CREATE TABLE "Coupon" (
  "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
  "code" TEXT NOT NULL,
  "description" TEXT NOT NULL DEFAULT '',
  "discountType" TEXT NOT NULL DEFAULT 'fixed',
  "value" INTEGER NOT NULL,
  "minOrder" INTEGER NOT NULL DEFAULT 0,
  "maxDiscount" INTEGER,
  "usageLimit" INTEGER,
  "usedCount" INTEGER NOT NULL DEFAULT 0,
  "active" BOOLEAN NOT NULL DEFAULT true,
  "startsAt" DATETIME,
  "endsAt" DATETIME,
  "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" DATETIME NOT NULL
);
CREATE UNIQUE INDEX "Coupon_code_key" ON "Coupon"("code");
CREATE INDEX "Coupon_active_startsAt_endsAt_idx" ON "Coupon"("active", "startsAt", "endsAt");

ALTER TABLE "Order" ADD COLUMN "subtotal" INTEGER NOT NULL DEFAULT 0;
ALTER TABLE "Order" ADD COLUMN "discount" INTEGER NOT NULL DEFAULT 0;
ALTER TABLE "Order" ADD COLUMN "shippingFee" INTEGER NOT NULL DEFAULT 0;
ALTER TABLE "Order" ADD COLUMN "shippingMethod" TEXT NOT NULL DEFAULT 'delivery';
ALTER TABLE "Order" ADD COLUMN "couponCode" TEXT NOT NULL DEFAULT '';
ALTER TABLE "Order" ADD COLUMN "couponId" INTEGER REFERENCES "Coupon"("id") ON DELETE SET NULL;
ALTER TABLE "Order" ADD COLUMN "stockRestored" BOOLEAN NOT NULL DEFAULT false;
CREATE INDEX "Order_couponId_idx" ON "Order"("couponId");
