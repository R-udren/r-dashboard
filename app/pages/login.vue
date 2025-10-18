<script lang="ts" setup>
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { authClient } from "@/lib/auth-client";
import { ref } from "vue";

const isSignUp = ref(false);
const email = ref("");
const password = ref("");
const confirmPassword = ref("");
const isLoading = ref(false);
const error = ref("");

const handleEmailAuth = async () => {
  if (!email.value || !password.value) {
    error.value = "Please fill in all fields";
    return;
  }

  if (isSignUp.value && password.value !== confirmPassword.value) {
    error.value = "Passwords do not match";
    return;
  }

  try {
    isLoading.value = true;
    error.value = "";

    if (isSignUp.value) {
      await authClient.signUp.email({
        email: email.value,
        password: password.value,
        name: email.value.split("@")[0] || "User",
      });
    } else {
      await authClient.signIn.email({
        email: email.value,
        password: password.value,
      });
    }

    // Redirect on success
    navigateTo("/");
  } catch (err: any) {
    console.error("Auth error:", err);
    error.value =
      err?.message ||
      err?.toString() ||
      (isSignUp.value ? "Failed to sign up" : "Failed to sign in");
  } finally {
    isLoading.value = false;
  }
};

const toggleMode = () => {
  isSignUp.value = !isSignUp.value;
  error.value = "";
  email.value = "";
  password.value = "";
  confirmPassword.value = "";
};

const handleGoogleLogin = async () => {
  try {
    isLoading.value = true;
    error.value = "";
    await authClient.signIn.social({
      provider: "google",
      callbackURL: "/",
    });
  } catch (err: any) {
    error.value =
      err?.message || err?.toString() || "Failed to sign in with Google";
    console.error("Google login error:", err);
  } finally {
    isLoading.value = false;
  }
};

const handleDiscordLogin = async () => {
  try {
    isLoading.value = true;
    error.value = "";
    await authClient.signIn.social({
      provider: "discord",
      callbackURL: "/",
    });
  } catch (err: any) {
    error.value =
      err?.message || err?.toString() || "Failed to sign in with Discord";
    console.error("Discord login error:", err);
  } finally {
    isLoading.value = false;
  }
};
</script>

<template>
  <div
    class="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-background"
  >
    <Card
      class="relative z-10 border-border/50 bg-card/80 backdrop-blur-sm shadow-2xl w-sm"
    >
      <CardHeader class="space-y-1 text-center">
        <CardTitle class="text-2xl font-bold tracking-tight">
          {{ isSignUp ? "Create account" : "Sign in" }}
        </CardTitle>
      </CardHeader>

      <CardContent class="space-y-4">
        <!-- Error Display at Top -->
        <div
          v-if="error"
          class="rounded-md bg-destructive/10 border border-destructive/20 p-3 mb-2"
        >
          <p class="text-sm text-destructive flex items-center gap-2">
            <Icon name="lucide:alert-circle" class="h-4 w-4 flex-shrink-0" />
            <span>{{ error }}</span>
          </p>
        </div>

        <!-- Social Login Buttons -->
        <div class="grid gap-3">
          <Button
            variant="outline"
            class="group relative overflow-hidden transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            :disabled="isLoading"
            @click="handleGoogleLogin"
          >
            <Icon name="logos:google-icon" class="mr-2 h-4 w-4" />
            Continue with Google
          </Button>

          <Button
            variant="outline"
            class="group relative overflow-hidden transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            :disabled="isLoading"
            @click="handleDiscordLogin"
          >
            <Icon name="logos:discord-icon" class="mr-2 h-4 w-4" />
            Continue with Discord
          </Button>
        </div>

        <!-- Separator -->
        <div class="relative flex items-center py-2">
          <Separator class="flex-1" />
          <span
            class="px-4 text-xs text-muted-foreground uppercase tracking-wider"
          >
            Or continue with
          </span>
          <Separator class="flex-1" />
        </div>

        <!-- Email Auth Form -->
        <form @submit.prevent="handleEmailAuth" class="space-y-4">
          <div class="space-y-2">
            <Label for="email">Email</Label>
            <Input
              id="email"
              v-model="email"
              type="email"
              placeholder="name@example.com"
              :disabled="isLoading"
              required
              class="transition-all duration-200"
            />
          </div>

          <div class="space-y-2">
            <Label for="password">Password</Label>
            <Input
              id="password"
              v-model="password"
              type="password"
              placeholder="••••••••"
              :disabled="isLoading"
              required
              class="transition-all duration-200"
            />
          </div>

          <div v-if="isSignUp" class="space-y-2">
            <Label for="confirmPassword">Confirm Password</Label>
            <Input
              id="confirmPassword"
              v-model="confirmPassword"
              type="password"
              placeholder="••••••••"
              :disabled="isLoading"
              required
              class="transition-all duration-200"
            />
          </div>

          <Button
            type="submit"
            class="w-full relative overflow-hidden group transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            :disabled="isLoading"
          >
            <span
              v-if="!isLoading"
              class="flex items-center justify-center gap-2"
            >
              <Icon
                :name="isSignUp ? 'lucide:user-plus' : 'lucide:log-in'"
                class="h-4 w-4"
              />
              {{ isSignUp ? "Create account" : "Sign in" }}
            </span>
            <span v-else class="flex items-center justify-center gap-2">
              <Icon name="lucide:loader-2" class="h-4 w-4 animate-spin" />
              {{ isSignUp ? "Creating account..." : "Signing in..." }}
            </span>
          </Button>
        </form>
      </CardContent>

      <CardFooter class="flex flex-col space-y-3">
        <div v-if="!isSignUp" class="text-center text-sm text-muted-foreground">
          <a
            href="#"
            class="text-primary hover:underline underline-offset-4 transition-colors"
          >
            Forgot your password?
          </a>
        </div>

        <Separator />

        <div class="text-center text-sm text-muted-foreground">
          {{ isSignUp ? "Already have an account?" : "Don't have an account?" }}
          <button
            type="button"
            @click="toggleMode"
            class="text-primary font-medium hover:underline underline-offset-4 transition-colors ml-1"
          >
            {{ isSignUp ? "Sign in" : "Sign up" }}
          </button>
        </div>
      </CardFooter>
    </Card>
  </div>
</template>

<style scoped>
/* Smooth transitions for interactive elements */
button {
  will-change: transform;
}
</style>
