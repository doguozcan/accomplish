<script setup lang="ts">
import { Head } from '@inertiajs/vue3'
import { Form, Link } from '@adonisjs/inertia/vue'
import { ArrowLeft } from '@lucide/vue'
import { DESCRIPTION_MAX_LENGTH, TITLE_MAX_LENGTH } from '#shared/constants/task'
</script>

<template>
  <Head title="New Task" />

  <div class="w-full max-w-3xl mx-auto flex flex-col gap-6 py-6">
    <Button variant="ghost" size="sm" class="self-start" as-child>
      <Link route="tasks.index">
        <ArrowLeft />
        Back to tasks
      </Link>
    </Button>

    <Card>
      <CardHeader>
        <CardTitle>New Task</CardTitle>
        <CardDescription>What do you want to accomplish?</CardDescription>
      </CardHeader>
      <CardContent>
        <Form v-slot="{ processing, errors }" route="tasks.store">
          <FieldGroup>
            <Field>
              <FieldLabel for="title">Title</FieldLabel>
              <Input
                id="title"
                name="title"
                type="text"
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
                :maxlength="DESCRIPTION_MAX_LENGTH"
                placeholder="Optional details"
              />
              <FieldError v-if="errors.description" :errors="[errors.description]" />
            </Field>
            <Field orientation="horizontal" class="justify-end">
              <Button variant="outline" as-child>
                <Link route="tasks.index">Cancel</Link>
              </Button>
              <Button type="submit" :disabled="processing">Create Task</Button>
            </Field>
          </FieldGroup>
        </Form>
      </CardContent>
    </Card>
  </div>
</template>
