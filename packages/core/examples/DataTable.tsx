import { useState } from "react";
import { Badge, Button, DataTable, type ColumnDef, type SortDirection } from "@dem-ui/core";

interface Beer {
  id: string;
  name: string;
  abv: number;
  isPublished: boolean;
}

const COLUMNS: ColumnDef<Beer>[] = [
  { key: "name", header: "Name", sortable: true },
  { key: "abv", header: "ABV", align: "right", sortable: true, render: (beer) => `${beer.abv}%` },
  { key: "isPublished", header: "Status", render: (beer) => <Badge variant={beer.isPublished ? "success" : "neutral"}>{beer.isPublished ? "Live" : "Draft"}</Badge> },
];

export function BeerTable({ beers }: { beers: Beer[] }) {
  const [sort, setSort] = useState<{ key: "name" | "abv"; direction: SortDirection }>({ key: "name", direction: "asc" });
  // The table reports the order it wants; sorting the rows is up to the project.
  const rows = [...beers].sort((a, b) => {
    const order = sort.key === "abv" ? a.abv - b.abv : a.name.localeCompare(b.name);
    return sort.direction === "asc" ? order : -order;
  });
  return (
    <DataTable
      data={rows}
      columns={COLUMNS}
      keyExtractor={(beer) => beer.id}
      sortKey={sort.key}
      sortDirection={sort.direction}
      onSortChange={(key, direction) => setSort({ key: key === "abv" ? "abv" : "name", direction })}
      rowActions={(beer) => <Button size="sm" variant="ghost" href={`/admin/beers/${beer.id}`}>Edit</Button>}
      emptyState="No beers yet."
    />
  );
}
