import { useState } from "react";
import { Select, type SelectOption } from "@dem-ui/core";

const COUNTRIES: SelectOption[] = [
  { value: "it", label: "Italy" },
  { value: "kh", label: "Cambodia" },
];

export function CountryFields() {
  const [country, setCountry] = useState("it");
  const [visited, setVisited] = useState<string[]>([]);
  return (
    <>
      <Select label="Country" name="country" options={COUNTRIES} value={country} onChange={setCountry} />
      <Select multiple searchable label="Visited" options={COUNTRIES} value={visited} onChange={setVisited} />
    </>
  );
}
