<script setup lang="ts">
import { usePage } from '@inertiajs/vue3'
import { Award, ListTodo, LogOut, Plus } from '@lucide/vue'
import { computed } from 'vue'

const page = usePage()
const user = computed(() => page.props.user)
</script>

<template>
  <nav class="sticky top-0 z-50 flex p-4 border-b bg-background">
    <div class="flex gap-2">
      <NavigationBarButton route="home">
        <Award />
        Accomplish
      </NavigationBarButton>

      <Separator v-if="user" orientation="vertical" />

      <NavigationBarButton v-if="user" route="tasks.index">
        <ListTodo />
        Tasks
      </NavigationBarButton>

      <NavigationBarButton v-if="user" route="tasks.create">
        <Plus />
        New Task
      </NavigationBarButton>
    </div>

    <div class="flex flex-1 justify-end space-x-2">
      <ConfettiToggle v-if="user" />
      <ThemeToggle />

      <NavigationBarButton v-if="user" route="session.destroy">
        <LogOut />
        Sign Out
      </NavigationBarButton>
    </div>
  </nav>
</template>
