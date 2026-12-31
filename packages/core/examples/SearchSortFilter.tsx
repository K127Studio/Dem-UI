import { useState } from "react";
import { Pagination, SearchSortFilter, type FilterField, type FilterValues } from "@dem-ui/core";

const SORT = [
  { value: "new", label: "Newest" },
  { value: "name", label: "Name" },
];

// The first option of a "select" filter means "no filter".
const FILTERS: FilterField[] = [
  { type: "select", key: "style", label: "Style", options: [{ value: "", label: "All" }, { value: "ipa", label: "IPA" }] },
  { type: "toggle", key: "inStock", label: "In stock only" },
];

// In a real list this state usually lives in the URL, through the project's router.
export function BeerFilters() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("new");
  const [filters, setFilters] = useState<FilterValues>({});
  const [page, setPage] = useState(1);
  return (
    <>
      <SearchSortFilter search={search} onSearchChange={setSearch} sortOptions={SORT} sort={sort} onSortChange={setSort} filters={FILTERS} filterValues={filters} onFiltersChange={setFilters} />
      <Pagination variant="numbered" page={page} onPageChange={setPage} totalCount={42} perPage={10} />
    </>
  );
}
