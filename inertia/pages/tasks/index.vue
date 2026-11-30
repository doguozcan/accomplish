<script setup lang="ts">
import { Head } from '@inertiajs/vue3'
import { ListTodo } from '@lucide/vue'
import { type Data } from '@generated/data'
import AppLayout from '~/layouts/app.vue'
import { Checkbox } from '~/components/ui/checkbox'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '~/components/ui/empty'
import { Item, ItemContent, ItemGroup, ItemMedia, ItemTitle } from '~/components/ui/item'

defineOptions({
  layout: AppLayout,
})

defineProps<{
  tasks: Data.Task[]
}>()
</script>

<template>
  <Head title="Tasks" />

  <div class="mx-auto flex w-full max-w-2xl flex-col">
    <ItemGroup v-if="tasks.length" class="gap-2">
      <Item v-for="task in tasks" :key="task.id" variant="outline" size="sm">
        <ItemMedia>
          <Checkbox :model-value="Boolean(task.completed)" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle :class="task.completed ? 'text-muted-foreground line-through' : ''">
            {{ task.content }}
          </ItemTitle>
        </ItemContent>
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
