import factory from '@adonisjs/lucid/factories'
import User from '#models/user'
import { TaskFactory } from './task_factory.ts'

export const UserFactory = factory
  .define(User, async ({ faker }) => {
    return {
      fullName: faker.person.fullName(),
      email: faker.internet.email().toLowerCase(),
      password: 'password',
    }
  })
  .relation('tasks', () => TaskFactory)
  .build()
