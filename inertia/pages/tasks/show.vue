<script setup lang="ts">
import { Head } from '@inertiajs/vue3'
import { Link } from '@adonisjs/inertia/vue'
import { Pencil, Trash2 } from '@lucide/vue'
import { type Data } from '@generated/data'
import AppLayout from '~/layouts/app.vue'
import { useDateFormat } from '@vueuse/core'

defineOptions({
  layout: AppLayout,
})

defineProps<{
  task: Data.Task
}>()
</script>

<template>
  <Head title="Task" />

  <Card class="w-full max-w-lg mx-auto h-fit">
    <CardHeader>
      <CardTitle>
        {{ task.content }}
      </CardTitle>
      <CardDescription>Task #{{ task.id }}</CardDescription>
    </CardHeader>
    <CardContent>
      <div class="flex flex-col gap-2 text-sm">
        <p>
          <span class="text-muted-foreground">Status:</span>
          {{ task.completed ? 'Completed' : 'Pending' }}
        </p>
        <p>
          <span class="text-muted-foreground">Created at:</span>
          {{ useDateFormat(() => task.createdAt!, 'DD.MM.YYYY HH:mm') }}
        </p>
        <p>
          <span class="text-muted-foreground">Updated at:</span>
          {{ useDateFormat(() => task.updatedAt!, 'DD.MM.YYYY HH:mm') }}
        </p>
      </div>

      <Separator class="my-6" />

      <div class="flex items-center justify-between gap-2">
        <Link route="tasks.index" class="text-sm text-muted-foreground hover:underline">
          Back to tasks
        </Link>
        <div class="flex gap-2">
          <Button as-child variant="outline" size="sm">
            <Link route="tasks.edit" :params="{ id: task.id }">
              <Pencil />
              Edit
            </Link>
          </Button>
          <Button as-child variant="destructive" size="sm">
            <Link as="button" route="tasks.destroy" :params="{ id: task.id }">
              <Trash2 />
              Delete
            </Link>
          </Button>
        </div>
      </div>
    </CardContent>
  </Card>
</template>
