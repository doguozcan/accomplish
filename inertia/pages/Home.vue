<script setup lang="ts">
import { Head } from '@inertiajs/vue3'
import { ListChecks, NotebookPen, ShieldCheck, Target } from '@lucide/vue'

const year = new Date().getFullYear()

const features = [
  {
    name: 'Capture',
    icon: NotebookPen,
    description: 'Write tasks down the moment they come to mind, with an optional description.',
  },
  {
    name: 'Focus',
    icon: Target,
    description: 'See only what is still pending, newest first, so the next step is always clear.',
  },
  {
    name: 'Complete',
    icon: ListChecks,
    description: 'Check tasks off in one click and reopen them just as easily if plans change.',
  },
  {
    name: 'Private',
    icon: ShieldCheck,
    description: 'Your tasks belong to your account alone. Nobody else can display them.',
  },
]
</script>

<template>
  <Head title="Home" />

  <div class="w-full max-w-5xl mx-auto flex flex-col gap-12 py-12">
    <section class="flex flex-col items-center text-center gap-6">
      <Badge>Straightforward Task Management</Badge>

      <h1 class="text-4xl sm:text-5xl font-bold tracking-tight">
        Get things done with Accomplish!
      </h1>

      <p class="max-w-xl text-md text-muted-foreground">
        Capture what needs doing, focus on what's pending, and finish things.
      </p>
    </section>

    <Separator />

    <section class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Card v-for="item in features" :key="item.name">
        <CardHeader>
          <component :is="item.icon" class="size-6 text-muted-foreground" />
          <CardTitle>{{ item.name }}</CardTitle>
          <CardDescription>{{ item.description }}</CardDescription>
        </CardHeader>
      </Card>
    </section>

    <Separator />

    <footer
      class="flex flex-col sm:flex-row items-center justify-between text-sm text-muted-foreground"
    >
      <span>© {{ year }} Accomplish</span>

      <Button as-child variant="ghost" size="sm">
        <a href="https://github.com/doguozcan/accomplish" target="_blank" rel="noopener noreferrer">
          <GitHub />
          View the source code
        </a>
      </Button>
    </footer>
  </div>
</template>
