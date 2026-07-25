CREATE TABLE "JobPosting" (
  "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
  "slug" TEXT NOT NULL,
  "title" TEXT NOT NULL,
  "description" TEXT NOT NULL DEFAULT '',
  "content" TEXT NOT NULL DEFAULT '',
  "location" TEXT NOT NULL DEFAULT '',
  "department" TEXT NOT NULL DEFAULT '',
  "employmentType" TEXT NOT NULL DEFAULT 'full-time',
  "imageUrl" TEXT NOT NULL DEFAULT '',
  "published" BOOLEAN NOT NULL DEFAULT true,
  "closesAt" DATETIME,
  "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" DATETIME NOT NULL
);

CREATE UNIQUE INDEX "JobPosting_slug_key" ON "JobPosting"("slug");
CREATE INDEX "JobPosting_published_createdAt_idx"
  ON "JobPosting"("published", "createdAt");
