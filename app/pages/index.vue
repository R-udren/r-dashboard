<script setup lang="ts">
import { FlickeringGrid } from "~/components/ui/flickering-grid";
</script>

<template>
  <ClientOnly>
    <FlickeringGrid
      class="relative inset-0 z-0 [mask-image:radial-gradient(500px_circle_at_center,white,transparent)] min-w-screen h-screen"
      :square-size="6"
      :grid-gap="10"
      color="#60A5FA"
      :max-opacity="0.5"
      :flicker-chance="0.1"
    />
  </ClientOnly>
</template>
