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
  UserPlus,
  Focus,
} from '@lucide/vue'

const page = usePage()
const user = computed(() => page.props.user)

const year = new Date().getFullYear()

const steps = [
  { step: 1, title: 'Sign up', description: 'Create a free account.', icon: UserPlus },
  { step: 2, title: 'Add tasks', description: 'Write down what you need to do.', icon: Plus },
  {
    step: 3,
    title: 'Check them off',
    description: 'Mark tasks done as you finish them.',
    icon: CircleCheck,
  },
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

      <Stepper class="flex w-full items-start gap-2">
        <StepperItem
          v-for="item in steps"
          :key="item.step"
          :step="item.step"
          class="relative flex w-full flex-col items-center justify-center"
        >
          <StepperTrigger>
            <StepperIndicator class="bg-muted">
              <component :is="item.icon" class="size-4" />
            </StepperIndicator>
          </StepperTrigger>
          <StepperSeparator
            v-if="item.step !== steps[steps.length - 1]?.step"
            class="absolute left-[calc(55%+20px)] right-[calc(-45%+10px)] top-5 block h-0.5 shrink-0 rounded-full bg-muted group-data-[state=completed]:bg-primary"
          />
          <div class="flex flex-col items-center text-center">
            <StepperTitle>{{ item.title }}</StepperTitle>
            <StepperDescription>{{ item.description }}</StepperDescription>
          </div>
        </StepperItem>
      </Stepper>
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
          <GitHub />
          View the source code
        </a>
      </Button>
    </footer>
  </div>
</template>
