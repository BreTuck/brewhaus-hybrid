import type { BreweryDto } from "@brewhaus/shared";

export function formatBreweryType(type: string): string {
  const typeFirstLetter: string = type.slice(0, 1).toUpperCase();
  const typeRemainingLetters: string = type.slice(1, type.length);
  return `${typeFirstLetter}${typeRemainingLetters}`;
}

export function disectBreweryAddress(brewery: BreweryDto): Array<string> {
  const parts: Array<string> = [];

  if (brewery.address_1?.length) parts.push(brewery.address_1);
  if (brewery.address_2?.length) parts.push(brewery.address_2);
  if (brewery.address_3?.length) parts.push(brewery.address_3);

  if (brewery.city.length > 0 && brewery.state.length > 0)
    parts.push(`${brewery.city}, ${brewery.state}`);
  else if (!brewery.city.length) parts.push(brewery.state);
  else parts.push(brewery.city);

  if (brewery.postal_code.length) parts.push(brewery.postal_code);

  return parts;
}
