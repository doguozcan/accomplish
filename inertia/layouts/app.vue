<script setup lang="ts">
import { Link } from '@adonisjs/inertia/vue'
import { usePage } from '@inertiajs/vue3'
import { LogOut, Award, UserKey, UserPlus, ListTodo, Plus } from '@lucide/vue'
import { computed } from 'vue'
import { client } from '~/client'

const page = usePage()
const user = computed(() => page.props.user)

const isCurrent = (routeName: string) => page.url && client.current(routeName)

const isHomePage = computed(() => isCurrent('home'))
const isCreateTaskPage = computed(() => isCurrent('tasks.create'))
const isTasksPage = computed(() => isCurrent('tasks.index'))
</script>

<template>
  <nav class="sticky top-0 z-50 flex p-4 border-b bg-background">
    <div class="flex gap-2">
      <Link route="home">
        <Button :variant="isHomePage ? 'default' : 'outline'">
          <Award />
          Accomplish
        </Button>
      </Link>

      <Separator v-if="user" orientation="vertical" />

      <Link v-if="user" route="tasks.index">
        <Button :variant="isTasksPage ? 'default' : 'outline'">
          <ListTodo />
          Tasks
        </Button>
      </Link>

      <Link v-if="user" route="tasks.create">
        <Button :variant="isCreateTaskPage ? 'default' : 'outline'">
          <Plus />
          New Task
        </Button>
      </Link>
    </div>

    <div class="flex flex-1 justify-end space-x-2">
      <Theme />

      <div v-if="user">
        <Link route="session.destroy">
          <Button>
            <LogOut />
            Sign Out
          </Button>
        </Link>
      </div>

      <div v-else class="space-x-2">
        <Link route="session.create">
          <Button variant="outline">
            <UserKey />
            Sign In
          </Button>
        </Link>

        <Link route="registration.create">
          <Button>
            <UserPlus />
            Sign Up
          </Button>
        </Link>
      </div>
    </div>
  </nav>

  <div class="flex p-4 min-h-[calc(100vh-(--spacing(16)))] bg-background">
    <slot />
  </div>

  <Toaster />
</template>
