<script setup lang="ts">
import { Head } from '@inertiajs/vue3'
import { Form, Link } from '@adonisjs/inertia/vue'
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
          <FormField
            name="content"
            label="Content"
            type="text"
            :error="errors.content"
            required
            minlength="3"
            maxlength="255"
          />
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
