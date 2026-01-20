export const BREWERY_API_URL: string = 'https://api.openbrewerydb.org/v1';

export function calculatePaginationPage(skip: number, take: number): number {
  const calulatedPage: number = skip / take;
  return (isNaN(calulatedPage) ? 0 : calulatedPage) + 1;
}
