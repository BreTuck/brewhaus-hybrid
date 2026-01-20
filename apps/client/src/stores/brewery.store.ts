import { BreweryDto, type PaginationResultDto } from "@brewhaus/shared";
import { defineStore } from "pinia";
import { ref, type Ref } from "vue";

export const useBreweryStore = defineStore("brewery", () => {
  const activeBrewery: Ref<BreweryDto | null> = ref(null);
  const breweries: Ref<Array<BreweryDto>> = ref([]);
  const error: Ref<null | string> = ref(null);
  const isLoading: Ref<boolean> = ref(false);
  const searchTerm: Ref<string> = ref("");

  const dataAvailable: Ref<boolean> = ref(true);
  const FETCH_COUNT: number = 20;
  const breweryEndpoint: string = `${import.meta.env.VITE_BH_BASE_URL}/brewery`;

  function clearActiveBrewery() {
    activeBrewery.value = null;
  }

  async function fetchData(): Promise<void> {
    if (isLoading.value || !dataAvailable) return;

    isLoading.value = true;
    error.value = null;

    try {
      const skip: number = breweries.value.length;

      const params = new URLSearchParams({
        skip: skip.toString(),
        take: FETCH_COUNT.toString(),
      });

      let endpointUrl: string = "";
      const query: string = searchTerm.value.trim();

      if (!query.length)
        endpointUrl = `${breweryEndpoint}/list?${params.toString()}`;
      else {
        params.append("term", query);
        endpointUrl = `${breweryEndpoint}/search?${params.toString()}`;
      }

      const response = await fetch(endpointUrl, {
        headers: {
          "Content-Type": "application/json",
        },
        method: "GET",
      });

      if (!response.ok)
        throw new Error(`Data request failed with status: ${response.status}`);

      const payload: PaginationResultDto<BreweryDto> = await response.json();

      console.log(payload);

      breweries.value.push(...payload.data);

      if (!payload.page.hasNext) dataAvailable.value = false;
    } catch (err) {
      console.error(
        `Loading Brewery List failed; Attempted to skip: ${breweries.value.length}, take: ${FETCH_COUNT}`,
      );
      error.value = `Unable to load breweries`;
    } finally {
      isLoading.value = false;
    }
  }

  async function loadBrewery(id: string): Promise<void> {
    activeBrewery.value = null;

    const existing: BreweryDto | undefined = breweries.value.find(
      (brewery: BreweryDto) => brewery.id === id,
    );

    if (existing) activeBrewery.value = existing;

    try {
      const params = new URLSearchParams({ id });
      const endpointUrl: string = `${breweryEndpoint}?${params}`;
      const response = await fetch(endpointUrl, {
        headers: {
          "Content-Type": "application/json",
        },
        method: "GET",
      });

      if (!response.ok)
        throw new Error(`Data request failed with status: ${response.status}`);

      const data: BreweryDto = await response.json();

      activeBrewery.value = data;

      if (existing) Object.assign(existing, data);
    } catch (err) {
      console.error(`Attempt to load brewery with ID: ${id} failed `);
      error.value = `Unable to load brewery details`;
    }
  }

  function reset() {
    breweries.value = [];
    dataAvailable.value = true;
    error.value = null;
    isLoading.value = false;
    searchTerm.value = "";
  }

  async function triggerSearch(newTerm: string): Promise<void> {
    console.log("search triggered: ");
    if (newTerm === searchTerm.value) return;
    console.log(newTerm);

    searchTerm.value = newTerm;

    // Reset current list results
    breweries.value = [];
    dataAvailable.value = true;

    await fetchData();
  }

  return {
    activeBrewery,
    breweries,
    clearActiveBrewery,
    dataAvailable,
    error,
    fetchData,
    isLoading,
    loadBrewery,
    searchTerm,
    triggerSearch,
  };
});
