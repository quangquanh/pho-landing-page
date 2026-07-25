ALTER TABLE "Article" ADD COLUMN "seoTitle" TEXT NOT NULL DEFAULT '';
ALTER TABLE "Article" ADD COLUMN "seoDescription" TEXT NOT NULL DEFAULT '';
ALTER TABLE "Article" ADD COLUMN "canonicalUrl" TEXT NOT NULL DEFAULT '';
ALTER TABLE "Article" ADD COLUMN "ogImageUrl" TEXT NOT NULL DEFAULT '';
ALTER TABLE "Article" ADD COLUMN "noIndex" BOOLEAN NOT NULL DEFAULT false;

CREATE TABLE "ArticleBlock" (
  "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
  "articleId" INTEGER NOT NULL,
  "type" TEXT NOT NULL,
  "heading" TEXT NOT NULL DEFAULT '',
  "body" TEXT NOT NULL DEFAULT '',
  "imageUrl" TEXT NOT NULL DEFAULT '',
  "imageAlt" TEXT NOT NULL DEFAULT '',
  "caption" TEXT NOT NULL DEFAULT '',
  "sortOrder" INTEGER NOT NULL DEFAULT 0,
  "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" DATETIME NOT NULL,
  CONSTRAINT "ArticleBlock_articleId_fkey"
    FOREIGN KEY ("articleId") REFERENCES "Article" ("id")
    ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE INDEX "ArticleBlock_articleId_sortOrder_idx"
ON "ArticleBlock"("articleId", "sortOrder");
