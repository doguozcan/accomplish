import type User from '#models/user'
import type Task from '#models/task'
import { BasePolicy } from '@adonisjs/bouncer'

export default class TaskPolicy extends BasePolicy {
  show(user: User, task: Task) {
    return user.id === task.userId
  }

  edit(user: User, task: Task) {
    return user.id === task.userId
  }

  update(user: User, task: Task) {
    return user.id === task.userId
  }

  destroy(user: User, task: Task) {
    return user.id === task.userId
  }
}
