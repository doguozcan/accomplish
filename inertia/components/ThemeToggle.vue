<script setup lang="ts">
import { computed } from 'vue'
import { Moon, Sun } from '@lucide/vue'
import { useColorMode } from '@vueuse/core'

const colorMode = useColorMode()
const isDark = computed(() => colorMode.value === 'dark')
</script>

<template>
  <Button
    variant="outline"
    size="icon"
    :title="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
    @click="colorMode = isDark ? 'light' : 'dark'"
  >
    <Moon v-if="isDark" />
    <Sun v-else />
  </Button>
</template>
