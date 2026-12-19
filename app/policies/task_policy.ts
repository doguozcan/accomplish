import type User from '#models/user'
import type Task from '#models/task'
import { BasePolicy } from '@adonisjs/bouncer'

export default class TaskPolicy extends BasePolicy {
  view(user: User, task: Task) {
    return user.id === task.userId
  }

  edit(user: User, task: Task) {
    return user.id === task.userId
  }

  complete(user: User, task: Task) {
    return user.id === task.userId
  }

  reopen(user: User, task: Task) {
    return user.id === task.userId
  }

  delete(user: User, task: Task) {
    return user.id === task.userId
  }
}
