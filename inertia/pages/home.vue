<script setup lang="ts">
import { computed } from 'vue'
import { Head, usePage } from '@inertiajs/vue3'
import { Link } from '@adonisjs/inertia/vue'
import {
  Award,
  CircleCheck,
  ListTodo,
  Pencil,
  Plus,
  ShieldCheck,
  UserKey,
  Focus,
} from '@lucide/vue'
import AppLayout from '~/layouts/app.vue'
import { Button } from '~/components/ui/button'
import { Separator } from '~/components/ui/separator'
import { Card, CardDescription, CardHeader, CardTitle } from '~/components/ui/card'

defineOptions({
  layout: AppLayout,
})

const page = usePage()
const user = computed(() => page.props.user)

const year = new Date().getFullYear()

const steps = [
  { title: 'Sign up', description: 'Create a free account.' },
  { title: 'Add tasks', description: 'Write down what you need to do.' },
  { title: 'Check them off', description: 'Mark tasks done as you finish them.' },
]

const features = [
  {
    icon: Plus,
    title: 'Create tasks',
    description: 'Add a task in seconds.',
  },
  {
    icon: ListTodo,
    title: 'Stay organized',
    description: 'All your tasks in one list.',
  },
  {
    icon: Pencil,
    title: 'Edit anytime',
    description: 'Change or delete tasks when plans change.',
  },
  {
    icon: CircleCheck,
    title: 'Track progress',
    description: 'Check off tasks as you finish them.',
  },
  {
    icon: ShieldCheck,
    title: 'Private by default',
    description: 'Only you can see your tasks.',
  },
  {
    icon: Focus,
    title: 'Simple',
    description: 'No clutter. Just your tasks.',
  },
]
</script>

<template>
  <Head title="Home" />

  <div class="mx-auto flex w-full max-w-5xl flex-col gap-12 py-8">
    <section class="flex flex-col items-center gap-6 text-center">
      <div
        class="flex size-14 items-center justify-center rounded-xl bg-primary text-primary-foreground"
      >
        <Award class="size-7" />
      </div>

      <div class="flex flex-col gap-3">
        <h1 class="text-4xl font-bold tracking-tight sm:text-5xl">Accomplish</h1>
        <p class="max-w-xl text-lg text-muted-foreground">A simple way to get things done.</p>
      </div>

      <div v-if="user" class="flex gap-2">
        <Button as-child size="lg">
          <Link route="tasks.index">
            <ListTodo />
            View tasks
          </Link>
        </Button>
        <Button as-child size="lg" variant="outline">
          <Link route="tasks.create">
            <Plus />
            New task
          </Link>
        </Button>
      </div>

      <Button v-else as-child size="lg" variant="outline">
        <Link route="session.create">
          <UserKey />
          Sign in
        </Link>
      </Button>
    </section>

    <Separator />

    <section class="flex flex-col gap-6">
      <div class="flex flex-col gap-1 text-center">
        <h2 class="text-2xl font-semibold tracking-tight">What you can do?</h2>
        <p class="text-muted-foreground">Simple tools for your tasks.</p>
      </div>

      <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card v-for="feature in features" :key="feature.title">
          <CardHeader>
            <div class="mb-2 flex size-10 items-center justify-center rounded-lg bg-muted">
              <component :is="feature.icon" class="size-5" />
            </div>
            <CardTitle>{{ feature.title }}</CardTitle>
            <CardDescription>{{ feature.description }}</CardDescription>
          </CardHeader>
        </Card>
      </div>
    </section>

    <Separator />

    <section class="flex flex-col gap-6">
      <div class="flex flex-col gap-1 text-center">
        <h2 class="text-2xl font-semibold tracking-tight">How it works?</h2>
        <p class="text-muted-foreground">Three steps. That's it.</p>
      </div>

      <div class="grid gap-4 sm:grid-cols-3">
        <Card v-for="(step, index) in steps" :key="step.title">
          <CardHeader>
            <div
              class="mb-2 flex size-10 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground"
            >
              {{ index + 1 }}
            </div>
            <CardTitle>{{ step.title }}</CardTitle>
            <CardDescription>{{ step.description }}</CardDescription>
          </CardHeader>
        </Card>
      </div>
    </section>

    <Separator />

    <footer
      class="flex flex-col sm:flex-row items-center justify-between text-sm text-muted-foreground"
    >
      <div class="flex items-center gap-2">
        <Award class="size-3" />
        <span>© {{ year }} Accomplish</span>
      </div>

      <Button as-child variant="ghost" size="sm">
        <a href="https://github.com/doguozcan/accomplish" target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path
              d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 0-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.3-3.1-.2-.4-.6-1.6 0-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.6 1.6.2 2.8.1 3.2.8.8 1.3 1.9 1.3 3.1 0 4.7-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"
            />
          </svg>
          View the source code
        </a>
      </Button>
    </footer>
  </div>
</template>
