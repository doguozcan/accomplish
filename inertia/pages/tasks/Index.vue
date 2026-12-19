<script setup lang="ts">
import { type Data } from '@generated/data'
import { Head, router } from '@inertiajs/vue3'
import { Link } from '@adonisjs/inertia/vue'
import { CircleCheckBig, ClipboardList, Plus } from '@lucide/vue'
import { TASK_STATUSES } from '#shared/constants/task'
import { type TaskStatus } from '#shared/types/task'
import { computed } from 'vue'

const props = defineProps<{
  status: TaskStatus
  tasks: {
    data: Data.Task[]
    metadata: {
      total: number
      perPage: number
      currentPage: number
      lastPage: number
    }
  }
}>()

const filters = [
  {
    value: TASK_STATUSES.PENDING,
    label: 'Pending',
    icon: ClipboardList,
    emptyTitle: 'No pending tasks!',
    emptyDescription: 'Create a new task to start getting things done.',
  },
  {
    value: TASK_STATUSES.COMPLETED,
    label: 'Completed',
    icon: CircleCheckBig,
    emptyTitle: 'No completed tasks yet!',
    emptyDescription: 'Tasks you complete will show up here.',
  },
] as const

const activeFilter = computed(() => filters.find((filter) => filter.value === props.status))

function changeStatus(status: TaskStatus) {
  if (status === props.status) {
    return
  }

  router.reload({ data: { status, page: 1 } })
}

function changePage(page: number) {
  router.reload({ data: { status: props.status, page } })
}
</script>

<template>
  <Head title="Tasks" />

  <div class="w-full max-w-3xl mx-auto flex flex-col gap-6 py-6">
    <div class="flex justify-between">
      <h1 class="text-2xl font-bold tracking-tight">Tasks</h1>

      <Button as-child>
        <Link route="tasks.create">
          <Plus />
          New Task
        </Link>
      </Button>
    </div>

    <div class="flex gap-2">
      <Button
        v-for="filter in filters"
        :key="filter.value"
        :variant="filter.value === status ? 'default' : 'outline'"
        class="flex-1"
        @click="changeStatus(filter.value)"
      >
        <component :is="filter.icon" />
        {{ filter.label }}
      </Button>
    </div>

    <div class="flex flex-col gap-6">
      <Card v-if="!tasks.data.length">
        <CardContent class="flex flex-col items-center gap-4 text-center py-8">
          <component :is="activeFilter!.icon" class="size-8 text-muted-foreground" />
          <CardTitle>{{ activeFilter!.emptyTitle }}</CardTitle>
          <CardDescription>{{ activeFilter!.emptyDescription }}</CardDescription>
        </CardContent>
      </Card>

      <div v-for="task in tasks.data" v-else :key="task.id">
        <Link route="tasks.show" :params="{ id: task.id }">
          <Card class="hover:bg-accent hover:text-accent-foreground">
            <CardHeader>
              <CardTitle>
                {{ task.title }}
              </CardTitle>
              <CardDescription v-if="task.description" class="line-clamp-2">
                {{ task.description }}
              </CardDescription>
            </CardHeader>
          </Card>
        </Link>
      </div>

      <Pagination
        v-if="tasks.metadata.lastPage > 1"
        v-slot="{ page }"
        :page="tasks.metadata.currentPage"
        :total="tasks.metadata.total"
        :items-per-page="tasks.metadata.perPage"
        @update:page="changePage"
      >
        <PaginationContent v-slot="{ items }">
          <PaginationPrevious />

          <template v-for="(item, index) in items" :key="index">
            <PaginationItem
              v-if="item.type === 'page'"
              :value="item.value"
              :is-active="item.value === page"
            >
              {{ item.value }}
            </PaginationItem>
            <PaginationEllipsis v-else :index="index" />
          </template>

          <PaginationNext />
        </PaginationContent>
      </Pagination>
    </div>
  </div>
</template>
