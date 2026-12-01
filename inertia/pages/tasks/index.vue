<script setup lang="ts">
import { Head } from '@inertiajs/vue3'
import { Link, useRouter } from '@adonisjs/inertia/vue'
import { ListTodo, Pencil, Trash2 } from '@lucide/vue'
import { type Data } from '@generated/data'
import AppLayout from '~/layouts/app.vue'
import { Checkbox } from '~/components/ui/checkbox'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '~/components/ui/empty'
import { Button } from '~/components/ui/button'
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

defineProps<{
  tasks: Data.Task[]
}>()

const router = useRouter()

const toggleTask = (task: Data.Task) => {
  router.patch(
    { route: 'tasks.update', routeParams: { id: task.id } },
    { completed: !task.completed },
    { preserveScroll: true }
  )
}
</script>

<template>
  <Head title="Tasks" />

  <div class="mx-auto flex w-full max-w-2xl flex-col">
    <ItemGroup v-if="tasks.length" class="gap-2">
      <Item v-for="task in tasks" :key="task.id" variant="outline" size="sm">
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
