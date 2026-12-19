<script setup lang="ts">
import { type Data } from '@generated/data'
import { Head } from '@inertiajs/vue3'
import { Form, Link } from '@adonisjs/inertia/vue'
import { ArrowLeft } from '@lucide/vue'
import { DESCRIPTION_MAX_LENGTH, TITLE_MAX_LENGTH } from '#shared/constants/task'

defineProps<{
  task: Data.Task
}>()
</script>

<template>
  <Head :title="`Edit: ${task.title}`" />

  <div class="w-full max-w-3xl mx-auto flex flex-col gap-6 py-6">
    <Button variant="ghost" size="sm" class="self-start" as-child>
      <Link route="tasks.show" :params="{ id: task.id }">
        <ArrowLeft />
        Back to task
      </Link>
    </Button>

    <Card>
      <CardHeader>
        <CardTitle>Edit Task</CardTitle>
        <CardDescription>Update the details of your task.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form v-slot="{ processing, errors }" route="tasks.update" :params="{ id: task.id }">
          <FieldGroup>
            <Field>
              <FieldLabel for="title">Title</FieldLabel>
              <Input
                id="title"
                name="title"
                type="text"
                :default-value="task.title"
                :maxlength="TITLE_MAX_LENGTH"
                placeholder="e.g. Review the budget"
                required
                autofocus
              />
              <FieldError v-if="errors.title" :errors="[errors.title]" />
            </Field>
            <Field>
              <FieldLabel for="description">Description</FieldLabel>
              <Textarea
                id="description"
                name="description"
                :default-value="task.description"
                :maxlength="DESCRIPTION_MAX_LENGTH"
                placeholder="Optional details"
              />
              <FieldError v-if="errors.description" :errors="[errors.description]" />
            </Field>
            <Field orientation="horizontal" class="justify-end">
              <Button variant="outline" as-child>
                <Link route="tasks.show" :params="{ id: task.id }">Cancel</Link>
              </Button>
              <Button type="submit" :disabled="processing">Save Changes</Button>
            </Field>
          </FieldGroup>
        </Form>
      </CardContent>
    </Card>
  </div>
</template>
