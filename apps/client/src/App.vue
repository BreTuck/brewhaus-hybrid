<script setup lang="ts">
import { PROJECT_NAME, THEME_COLORS } from '@brewhaus/shared'
import { Button } from './components/ui/button'

console.log(`Project Name: ${PROJECT_NAME}`)

</script>

<template>
  <div class="flex h-screen w-full flex-col items-center justify-center space-y-4 bg-background text-foreground">

    <h1 class="text-4xl font-heading font-bold tracking-tight">
      {{ PROJECT_NAME }}
    </h1>

    <p class="text-muted-foreground">
      Golden Hour Theme Test
    </p>

    <Button size="lg" class="font-bold shadow-lg">
      Click Me (I should be Orange)
    </Button>

    <Button variant="secondary">
      Secondary Action
    </Button>

    <div class="p-4 border rounded-lg bg-card text-card-foreground shadow-sm">
      <p>Shared Constant Check: {{ THEME_COLORS.primary }}</p>
    </div>

  </div>
</template>
