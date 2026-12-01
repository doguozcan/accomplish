import { test } from '@japa/runner'
import User from '#models/user'
import Task from '#models/task'
import TaskPolicy from '#policies/task_policy'

const actions: Array<'show' | 'edit' | 'update' | 'destroy'> = ['show', 'edit', 'update', 'destroy']

function makeUser(id: number) {
  const user = new User()
  user.id = id
  return user
}

function makeTask(userId: number) {
  const task = new Task()
  task.userId = userId
  return task
}

test.group('TaskPolicy', () => {
  test('{$self} allows the owner of the task')
    .with(actions)
    .run(({ assert }, action) => {
      const policy = new TaskPolicy()
      const owner = makeUser(1)
      const task = makeTask(1)

      assert.isTrue(policy[action](owner, task))
    })

  test('{$self} denies a user who does not own the task')
    .with(actions)
    .run(({ assert }, action) => {
      const policy = new TaskPolicy()
      const otherUser = makeUser(2)
      const task = makeTask(1)

      assert.isFalse(policy[action](otherUser, task))
    })
})
