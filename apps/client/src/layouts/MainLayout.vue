<script setup lang="ts">
import { RouterView } from "vue-router";
import {
  CircleUser,
  Heart,
  Search,
  Settings,
  University,
  User,
} from "lucide-vue-next";
import Button from "@/components/ui/button/Button.vue";
</script>

<template>
  <div class="flex flex-col h-screen w-full">
    <main class="flex flex-1 flex-col overflow-hidden">
      <header
        class="backdrop-blur-md bg-background/80 border-b border-border flex gap-2 h-14 items-center m-0 pt-[env(safe-area-inset-top)] px-2 shrink-0 text-primary"
      >
        <University class="h-[2em] w-[2em]" />
        <span class="font-heading text-4xl">Brewhaus</span>
      </header>

      <div class="flex-1 overflow-hidden">
        <RouterView />
      </div>

      <nav
        class="bg-card border-t flex h-16 items-center justify-around pb-[env(safe-area-inset-bottom)] shrink-0"
      >
        <router-link
          to="/"
          active-class="font-bold text-primary"
          class="flex flex-col gap-1 items-center p-2 text-sm text-muted-foreground transition-colors"
        >
          <Search class="h-6 w-6" />
          <span class="font-medium">Browse</span>
        </router-link>

        <router-link
          to="/saved"
          active-class="font-bold text-primary"
          class="flex flex-col gap-1 items-center p-2 text-sm text-muted-foreground transition-colors"
        >
          <Heart class="h-6 w-6" />
          <span class="font-medium">Saved</span>
        </router-link>
      </nav>
    </main>
  </div>
</template>
