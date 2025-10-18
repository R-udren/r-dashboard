<script setup lang="ts">
import { Button } from "~/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { FlickeringGrid } from "~/components/ui/flickering-grid";
</script>

<template>
  <landing-header class="sticky top-0 z-50" />
  <!-- Background Grid -->
  <ClientOnly>
    <FlickeringGrid
      class="absolute top-0 left-0 w-full min-h-screen [mask-image:radial-gradient(500px_circle_at_center,white,transparent)] z-0 overflow-hidden"
      :square-size="6"
      :grid-gap="10"
      color="#60A5FA"
      :max-opacity="0.5"
      :flicker-chance="0.1"
    />
  </ClientOnly>

  <!-- Main Content -->
  <div class="relative z-10 min-h-screen w-full">
    <!-- Hero Section -->
    <section
      class="flex flex-col items-center justify-center px-6 text-center min-h-screen"
    >
      <div class="max-w-4xl space-y-8">
        <div class="space-y-4">
          <h1
            class="text-5xl md:text-7xl font-bold tracking-tight bg-gradient-to-r from-foreground via-foreground to-primary bg-clip-text text-transparent"
          >
            Your Data,
            <br />
            Your Way
          </h1>
          <p
            class="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            Transform your data into beautiful, interactive dashboards. Monitor,
            analyze, and visualize your metrics with powerful tools designed for
            modern teams.
          </p>
        </div>

        <div
          class="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Button size="lg" class="text-lg px-8 py-6" as-child>
            <NuxtLink to="/login">
              <Icon name="lucide:rocket" class="mr-2 h-5 w-5" />
              Start Building
            </NuxtLink>
          </Button>
          <Button
            variant="outline"
            size="lg"
            class="text-lg px-8 py-6"
            as-child
          >
            <NuxtLink to="/demo">
              <Icon name="lucide:play" class="mr-2 h-5 w-5" />
              View Demo
            </NuxtLink>
          </Button>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="px-6 py-20">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-bold mb-4">
            Everything you need to succeed
          </h2>
          <p class="text-xl text-muted-foreground max-w-2xl mx-auto">
            Powerful features designed to help you build better dashboards
            faster.
          </p>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Card class="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <div
                class="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4"
              >
                <Icon name="lucide:bar-chart-3" class="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Advanced Analytics</CardTitle>
              <CardDescription>
                Deep insights with real-time data visualization and
                comprehensive reporting tools.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card class="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <div
                class="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4"
              >
                <Icon name="lucide:shield" class="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Enterprise Security</CardTitle>
              <CardDescription>
                Bank-level security with end-to-end encryption and role-based
                access control.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card class="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <div
                class="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4"
              >
                <Icon name="lucide:zap" class="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Lightning Fast</CardTitle>
              <CardDescription>
                Optimized performance with instant loading and smooth
                interactions across all devices.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card class="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <div
                class="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4"
              >
                <Icon name="lucide:users" class="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Team Collaboration</CardTitle>
              <CardDescription>
                Work together seamlessly with shared dashboards and real-time
                collaboration features.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card class="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <div
                class="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4"
              >
                <Icon name="lucide:smartphone" class="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Mobile Ready</CardTitle>
              <CardDescription>
                Fully responsive design that works perfectly on desktop, tablet,
                and mobile devices.
              </CardDescription>
            </CardHeader>
          </Card>

          <Card class="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <div
                class="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4"
              >
                <Icon name="lucide:settings" class="h-6 w-6 text-primary" />
              </div>
              <CardTitle>Customizable</CardTitle>
              <CardDescription>
                Tailor every aspect to your needs with extensive customization
                and API integrations.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="px-6 py-20">
      <div class="max-w-4xl mx-auto text-center space-y-8">
        <div class="space-y-4">
          <h2 class="text-3xl md:text-4xl font-bold">Ready to get started?</h2>
          <p class="text-xl text-muted-foreground">
            Join thousands of teams already using R-Dashboard to power their
            data insights.
          </p>
        </div>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" class="text-lg px-8 py-6" as-child>
            <NuxtLink to="/login">
              <Icon name="lucide:arrow-right" class="mr-2 h-5 w-5" />
              Start Free Trial
            </NuxtLink>
          </Button>
          <Button
            variant="outline"
            size="lg"
            class="text-lg px-8 py-6"
            as-child
          >
            <NuxtLink to="/contact">Contact Sales</NuxtLink>
          </Button>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="border-t border-border/50 px-6 py-12">
      <div class="max-w-6xl mx-auto text-center">
        <div class="flex items-center justify-center space-x-2 mb-4">
          <div
            class="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center"
          >
            <Icon name="lucide:zap" class="h-3 w-3 text-primary" />
          </div>
          <span class="font-semibold">R-Dashboard</span>
        </div>
        <p class="text-sm text-muted-foreground">
          © 2025 R-Dashboard. All rights reserved.
        </p>
      </div>
    </footer>
  </div>
</template>

<style scoped>
/* Custom gradient text animation */
@keyframes gradient-shift {
  0%,
  100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}

.bg-gradient-to-r {
  background-size: 200% 200%;
  animation: gradient-shift 3s ease infinite;
}

/* Smooth scrolling for anchor links */
html {
  scroll-behavior: smooth;
}
</style>
