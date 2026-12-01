<script setup lang="ts">
import { computed } from 'vue'
import confetti from 'canvas-confetti'
import { Head } from '@inertiajs/vue3'
import { Link, useRouter } from '@adonisjs/inertia/vue'
import { ListTodo, Pencil, Trash2 } from '@lucide/vue'
import { type Data } from '@generated/data'
import AppLayout from '~/layouts/app.vue'
import { Checkbox } from '~/components/ui/checkbox'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '~/components/ui/empty'
import { Button } from '~/components/ui/button'
import { Progress } from '~/components/ui/progress'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '~/components/ui/card'
import {
  Item,
  ItemActions,
  ItemContent,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from '~/components/ui/item'

defineOptions({
  layout: AppLayout,
})

const props = defineProps<{
  tasks: Data.Task[]
}>()

const pendingTasks = computed(() => props.tasks.filter((task) => !task.completed))
const completedTasks = computed(() => props.tasks.filter((task) => task.completed))

const completedPercent = computed(() =>
  props.tasks.length ? Math.round((completedTasks.value.length / props.tasks.length) * 100) : 0
)

const sections = computed(() => [
  {
    title: 'To do',
    tasks: pendingTasks.value,
    empty: 'Nothing left to do.',
  },
  {
    title: 'Completed',
    tasks: completedTasks.value,
    empty: 'No completed tasks yet.',
  },
])

const router = useRouter()

const celebrate = () => {
  confetti({
    particleCount: 120,
    spread: 80,
    origin: { y: 0.6 },
    disableForReducedMotion: true,
  })
}

const toggleTask = (task: Data.Task) => {
  const completing = !task.completed

  router.patch(
    { route: 'tasks.update', routeParams: { id: task.id } },
    { completed: completing },
    {
      preserveScroll: true,
      onSuccess: () => {
        if (completing) {
          return celebrate()
        }
      },
    }
  )
}
</script>

<template>
  <Head title="Tasks" />

  <div class="mx-auto flex w-full max-w-2xl flex-col">
    <div v-if="tasks.length" class="flex flex-col gap-8">
      <Card>
        <CardHeader>
          <CardTitle class="text-3xl">{{ completedPercent }}% completed</CardTitle>
          <CardDescription>
            {{ completedTasks.length }} of {{ tasks.length }} tasks done ·
            {{ pendingTasks.length }} left
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Progress :model-value="completedPercent" />
        </CardContent>
      </Card>

      <section v-for="section in sections" :key="section.title" class="flex flex-col gap-3">
        <h2 class="text-lg font-semibold">
          {{ section.title }}
          <span class="text-muted-foreground">({{ section.tasks.length }})</span>
        </h2>

        <ItemGroup v-if="section.tasks.length" class="gap-2">
          <Item v-for="task in section.tasks" :key="task.id" variant="outline" size="sm">
            <ItemMedia>
              <Checkbox
                :model-value="Boolean(task.completed)"
                class="cursor-pointer"
                @update:model-value="toggleTask(task)"
              />
            </ItemMedia>
            <ItemContent>
              <ItemTitle :class="task.completed ? 'text-muted-foreground line-through' : ''">
                <Link route="tasks.show" :params="{ id: task.id }" class="hover:underline">
                  {{ task.content }}
                </Link>
              </ItemTitle>
            </ItemContent>
            <ItemActions>
              <Button as-child variant="ghost" size="icon-sm">
                <Link route="tasks.edit" :params="{ id: task.id }" class="text-muted-foreground">
                  <Pencil />
                </Link>
              </Button>
              <Button as-child variant="ghost" size="icon-sm">
                <Link
                  route="tasks.destroy"
                  :params="{ id: task.id }"
                  preserve-scroll
                  class="text-muted-foreground hover:text-destructive"
                >
                  <Trash2 />
                </Link>
              </Button>
            </ItemActions>
          </Item>
        </ItemGroup>

        <p
          v-else
          class="rounded-md border border-dashed p-4 text-center text-sm text-muted-foreground"
        >
          {{ section.empty }}
        </p>
      </section>
    </div>

    <Empty v-else class="border border-dashed">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <ListTodo />
        </EmptyMedia>
        <EmptyTitle>No tasks yet.</EmptyTitle>
        <EmptyDescription>You haven't added any tasks so far.</EmptyDescription>
      </EmptyHeader>
    </Empty>
  </div>
</template>
