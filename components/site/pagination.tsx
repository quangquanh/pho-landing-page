import Link from "next/link";

function buildHref(basePath: string, page: number, extraParams: Record<string, string | undefined>) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(extraParams)) {
    if (value) params.set(key, value);
  }
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `${basePath}?${query}` : basePath;
}

export function Pagination({
  basePath,
  page,
  totalPages,
  extraParams = {},
}: {
  basePath: string;
  page: number;
  totalPages: number;
  extraParams?: Record<string, string | undefined>;
}) {
  if (totalPages <= 1) return null;

  return (
    <nav className="site_pagination" aria-label="Phân trang">
      <ul className="pagination_list list-unstyled d-flex justify-content-center gap-2 flex-wrap">
        <li>
          {page > 1 ? (
            <Link href={buildHref(basePath, page - 1, extraParams)} className="btn btn-style-site" rel="prev">
              « Trước
            </Link>
          ) : (
            <span className="btn btn-style-site disabled" aria-disabled="true">
              « Trước
            </span>
          )}
        </li>
        <li className="align-self-center">
          Trang {page} / {totalPages}
        </li>
        <li>
          {page < totalPages ? (
            <Link href={buildHref(basePath, page + 1, extraParams)} className="btn btn-style-site" rel="next">
              Sau »
            </Link>
          ) : (
            <span className="btn btn-style-site disabled" aria-disabled="true">
              Sau »
            </span>
          )}
        </li>
      </ul>
    </nav>
  );
}
