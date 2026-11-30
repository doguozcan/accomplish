<script setup lang="ts">
import { Head } from '@inertiajs/vue3'
import { Form, Link } from '@adonisjs/inertia/vue'
import AppLayout from '~/layouts/app.vue'

defineOptions({
  layout: AppLayout,
})
</script>

<template>
  <Head title="Create Task" />

  <Card class="w-full max-w-lg mx-auto h-fit">
    <CardHeader>
      <CardTitle>New Task</CardTitle>
      <CardDescription>Describe what you want to accomplish.</CardDescription>
    </CardHeader>
    <CardContent>
      <Form v-slot="{ processing, errors }" route="tasks.store">
        <FieldGroup>
          <Field>
            <FieldLabel for="content">Content</FieldLabel>
            <Input id="content" name="content" type="text" required minlength="3" maxlength="255" />
            <FieldDescription v-if="errors.content" class="text-destructive">
              {{ errors.content }}
            </FieldDescription>
          </Field>
          <Field>
            <Button :disabled="processing">Create Task</Button>
            <FieldDescription class="text-center">
              <Link route="tasks.index">Back to tasks</Link>
            </FieldDescription>
          </Field>
        </FieldGroup>
      </Form>
    </CardContent>
  </Card>
</template>
