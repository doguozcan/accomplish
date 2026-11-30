import factory from '@adonisjs/lucid/factories'
import Task from '#models/task'

export const TaskFactory = factory
  .define(Task, async ({ faker }) => {
    return {
      content: faker.lorem.paragraph(),
      boolean: faker.datatype.boolean(),
    }
  })
  .build()
