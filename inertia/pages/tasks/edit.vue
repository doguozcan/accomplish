<script setup lang="ts">
import { ref } from 'vue'
import { Head } from '@inertiajs/vue3'
import { Form, Link } from '@adonisjs/inertia/vue'
import { type Data } from '@generated/data'

const props = defineProps<{
  task: Data.Task
}>()

const content = ref(props.task.content)
</script>

<template>
  <Head title="Edit Task" />

  <Card class="w-full max-w-lg mx-auto h-fit">
    <CardHeader>
      <CardTitle>Edit Task</CardTitle>
      <CardDescription>Update what you want to accomplish.</CardDescription>
    </CardHeader>
    <CardContent>
      <Form v-slot="{ processing, errors }" route="tasks.update" :params="{ id: task.id }">
        <FieldGroup>
          <FormField
            v-model="content"
            name="content"
            label="Content"
            type="text"
            :error="errors.content"
            required
            minlength="3"
            maxlength="255"
          />
          <Field>
            <Button :disabled="processing">Save Changes</Button>
            <FieldDescription class="text-center">
              <Link route="tasks.index">Back to tasks</Link>
            </FieldDescription>
          </Field>
        </FieldGroup>
      </Form>
    </CardContent>
  </Card>
</template>
