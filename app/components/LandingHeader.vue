<script lang="ts" setup></script>

<template>
  <!-- Navigation -->
  <nav class="flex items-center justify-between p-6">
    <div class="flex items-center space-x-2">
      <div
        class="h-8 w-8 rounded-full bg-primary/1 flex items-center justify-center"
      >
        <Icon name="lucide:zap" class="h-4 w-4 text-primary" />
      </div>
      <span class="text-xl font-bold text-foreground">R-Dashboard</span>
    </div>
    <div class="flex items-center space-x-4">
      <Button variant="ghost" as-child>
        <NuxtLink to="/login">Sign In</NuxtLink>
      </Button>
      <Button as-child>
        <NuxtLink to="/login">Get Started</NuxtLink>
      </Button>
    </div>
  </nav>
</template>
