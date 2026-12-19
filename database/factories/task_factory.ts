import factory from '@adonisjs/lucid/factories'
import { DateTime } from 'luxon'
import Task from '#models/task'
import { UserFactory } from '#database/factories/user_factory'
import { DESCRIPTION_MAX_LENGTH, TITLE_MAX_LENGTH } from '#shared/constants/task'

export const TaskFactory = factory
  .define(Task, async ({ faker }) => {
    const createdAt = faker.date.recent({ days: 7 })
    const updatedAt = faker.date.between({ from: createdAt, to: new Date() })
    const description = faker.helpers.maybe(
      () => faker.lorem.paragraphs({ min: 2, max: 10 }).slice(0, DESCRIPTION_MAX_LENGTH),
      { probability: 0.5 }
    )

    return {
      title: faker.lorem.sentence({ min: 5, max: 10 }).slice(0, TITLE_MAX_LENGTH),
      description,
      createdAt: DateTime.fromJSDate(createdAt),
      updatedAt: DateTime.fromJSDate(updatedAt),
      completedAt: null,
    }
  })
  .state('completed', (task, { faker }) => {
    const completedAt = DateTime.fromJSDate(
      faker.date.between({
        from: task.updatedAt!.toJSDate(),
        to: new Date(),
      })
    )

    task.updatedAt = completedAt
    task.completedAt = completedAt
  })
  .relation('user', () => UserFactory)
  .build()
