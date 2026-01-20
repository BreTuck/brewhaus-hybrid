<script setup lang="ts">
import { computed, onMounted, onUnmounted } from "vue";
import { storeToRefs } from "pinia";
import { useBreweryStore } from "@/stores/brewery.store";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { disectBreweryAddress, formatBreweryType } from "@/utils/brewery.util";

const prop = defineProps({
  id: {
    type: String,
    required: true,
  },
});

const breweryStore = useBreweryStore();
const { activeBrewery, error, isLoading } = storeToRefs(breweryStore);

onMounted(() => {
  breweryStore.loadBrewery(prop.id);
});

onUnmounted(() => breweryStore.clearActiveBrewery());

const breweryAddressParts = computed(() => {
  const brewery = activeBrewery.value;
  if (!brewery) return [];
  return disectBreweryAddress(brewery);
});
</script>

<template>
  <div class="flex flex-col gap-y-2 h-full w-full">
    <span v-if="isLoading">Loading</span>
    <span v-if="error && !activeBrewery">{{ error }}</span>

    <div
      v-if="activeBrewery"
      class="flex shrink-0 items-center justify-between bg-card/30 mx-4 px-2 py-4"
    >
      <h2 class="font-bold text-2xl">{{ activeBrewery.name }}</h2>
    </div>
    <Card class="mx-4">
      <CardHeader>
        <CardTitle class="text-lg">Location</CardTitle>
        <CardDescription class="text-lg">
          <span v-for="line of breweryAddressParts" :key="line">
            {{ line }}<br />
          </span>
        </CardDescription>
      </CardHeader>
      <CardContent
        v-if="activeBrewery?.brewery_type"
        class="flex gap-x-2 text-lg"
      >
        <span class="font-medium">Brewery Type: </span>
        <span>{{ formatBreweryType(activeBrewery.brewery_type) }}</span>
      </CardContent>
      <CardFooter class="flex flex-col items-baseline">
        <div v-if="activeBrewery?.website_url" class="flex gap-2">
          <span class="font-medium">Website:</span>
          <span>{{ activeBrewery?.website_url }}</span>
        </div>

        <div v-if="activeBrewery?.phone" class="flex gap-2">
          <span class="font-medium">Phone:</span>
          <span>{{ activeBrewery?.phone }}</span>
        </div>
      </CardFooter>
    </Card>
  </div>
</template>
