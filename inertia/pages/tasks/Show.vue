<script setup lang="ts">
import { type Data } from '@generated/data'
import { Head } from '@inertiajs/vue3'
import { Form, Link } from '@adonisjs/inertia/vue'
import {
  ArrowLeft,
  Check,
  Pencil,
  RotateCcw,
  Trash,
  FileCheck,
  FileSliders,
  FilePlus,
} from '@lucide/vue'
import { formatDate } from '~/utils/formatDate'

defineProps<{
  task: Data.Task
}>()
</script>

<template>
  <Head :title="task.title" />

  <div class="w-full max-w-3xl mx-auto flex flex-col gap-6 py-6">
    <Button variant="ghost" size="sm" class="self-start" as-child>
      <Link route="tasks.index">
        <ArrowLeft />
        Back to tasks
      </Link>
    </Button>

    <Card>
      <CardHeader>
        <CardTitle>
          {{ task.title }}
        </CardTitle>

        <CardAction class="flex gap-3">
          <Form
            v-if="task.completedAt"
            v-slot="{ processing }"
            route="tasks.reopen"
            :params="{ id: task.id }"
          >
            <Button variant="outline" :disabled="processing">
              <RotateCcw />
              Reopen
            </Button>
          </Form>

          <Form
            v-if="!task.completedAt"
            v-slot="{ processing }"
            route="tasks.complete"
            :params="{ id: task.id }"
          >
            <Button variant="outline" :disabled="processing">
              <Check />
              Complete
            </Button>
          </Form>

          <Button variant="outline" as-child>
            <Link route="tasks.edit" :params="{ id: task.id }">
              <Pencil />
              Edit
            </Link>
          </Button>

          <AlertDialog>
            <AlertDialogTrigger as-child>
              <Button variant="destructive">
                <Trash />
                Delete
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete this task?</AlertDialogTitle>
                <AlertDialogDescription>
                  "{{ task.title }}" will be permanently deleted. This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <Form v-slot="{ processing }" route="tasks.destroy" :params="{ id: task.id }">
                <AlertDialogFooter>
                  <AlertDialogCancel :disabled="processing">Cancel</AlertDialogCancel>
                  <Button type="submit" variant="destructive" :disabled="processing">
                    <Trash />
                    Delete
                  </Button>
                </AlertDialogFooter>
              </Form>
            </AlertDialogContent>
          </AlertDialog>
        </CardAction>
      </CardHeader>

      <CardContent>
        <p v-if="task.description">
          {{ task.description }}
        </p>
        <p v-else class="text-muted-foreground italic">No description.</p>
      </CardContent>

      <CardFooter>
        <div class="flex flex-col gap-1">
          <div class="flex gap-1 text-sm items-center text-muted-foreground">
            <FilePlus class="size-5" />
            <p class="">Created @</p>
            <p>{{ formatDate(task.createdAt) }}</p>
          </div>

          <div class="flex gap-1 text-sm items-center text-muted-foreground">
            <FileSliders class="size-5" />
            <p class="">Updated @</p>
            <p>{{ formatDate(task.updatedAt) }}</p>
          </div>

          <div
            v-if="task.completedAt"
            class="flex gap-1 text-sm items-center text-muted-foreground"
          >
            <FileCheck class="size-5" />
            <p class="">Completed @</p>
            <p>{{ formatDate(task.completedAt) }}</p>
          </div>
        </div>
      </CardFooter>
    </Card>
  </div>
</template>
