<script setup lang="ts">
import { useInfiniteScroll, watchDebounced } from "@vueuse/core";
import { useBreweryStore } from "@/stores/brewery.store";
import { storeToRefs } from "pinia";
import { ref, useTemplateRef, type Ref } from "vue";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
  ItemHeader,
  ItemSeparator,
} from "@/components/ui/item";
import { Separator } from "@/components/ui/separator";
import { CircleX, Link, Phone } from "lucide-vue-next";
import { formatBreweryType } from "@/utils/brewery.util";

const DEBOUNCE_DURATION: number = 350;
const DEBOUNCE_MAX_WAIT: number = 1000;

const listEl = useTemplateRef("breweryList");

const breweryStore = useBreweryStore();
const { breweries, error, isLoading } = storeToRefs(breweryStore);

const searchInput: Ref<string> = ref(breweryStore.searchTerm);

useInfiniteScroll(listEl, () => breweryStore.fetchData(), { distance: 10 });

watchDebounced(
  searchInput,
  async (newTerm: string) => {
    await breweryStore.triggerSearch(newTerm);

    if (listEl.value) listEl.value.scrollTop = 0;
  },
  { debounce: DEBOUNCE_DURATION, maxWait: DEBOUNCE_MAX_WAIT },
);

async function clearSearch(): Promise<void> {
  searchInput.value = "";
}
</script>

<template>
  <div class="flex flex-col h-full w-full">
    <div
      class="flex shrink-0 items-center justify-between border-b border-border bg-card/30 px-2 py-2 backdrop-blur-sm"
    >
      <ButtonGroup class="flex w-full">
        <InputGroup>
          <InputGroupInput
            v-model="searchInput"
            placeholder="Search Breweries..."
          />
          <Separator orientation="vertical" class="mr-1" />
          <InputGroupAddon align="inline-end">
            <InputGroupButton
              @click="clearSearch()"
              size="icon-xs"
              aria-label="Search"
            >
              <CircleX />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </ButtonGroup>
    </div>
    <div ref="breweryList" class="flex-1 overflow-y-auto p-4">
      <template v-for="(brewery, idx) in breweries" :key="brewery.id">
        <router-link
          :to="{ name: 'brewery-detail', params: { id: brewery.id } }"
        >
          <Item class="gap-y-1">
            <ItemHeader class="font-heading font-semibold text-xl"
              >{{ brewery.name }}
            </ItemHeader>

            <ItemContent>
              <ItemTitle class="flex flex-wrap gap-x-2 gap-y-0">
                <span>{{ brewery.city }}, {{ brewery.state }}</span>
                <span>{{ brewery.country }}</span>
              </ItemTitle>
              <ItemDescription class="flex gap-x-2">
                <span class="font-medium">Type: </span>
                <span class="font-semibold">
                  {{ formatBreweryType(brewery.brewery_type) }}
                </span>
              </ItemDescription>
            </ItemContent>

            <ItemActions>
              <Button
                v-if="brewery.phone"
                variant="outline"
                size="icon"
                class="border-primary text-primary"
              >
                <Phone />
              </Button>
              <Button
                v-if="brewery.website_url"
                variant="outline"
                size="icon"
                class="border-primary text-primary"
              >
                <Link />
              </Button>
            </ItemActions>
          </Item>
        </router-link>
        <ItemSeparator v-if="idx !== breweries.length - 1" />
      </template>

      <div v-if="isLoading">Loading...</div>
      <div v-if="error">{{ error }}</div>
    </div>
  </div>
</template>
