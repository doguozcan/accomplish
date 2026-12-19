import Task from '#models/task'
import TaskPolicy from '#policies/task_policy'
import { PER_PAGE, TASK_STATUSES } from '#shared/constants/task'
import TaskTransformer from '#transformers/task_transformer'
import { createTaskValidator, getTasksValidator, updateTaskValidator } from '#validators/task'
import type { HttpContext } from '@adonisjs/core/http'
import { DateTime } from 'luxon'

export default class TasksController {
  async index({ inertia, auth, request, response }: HttpContext) {
    const { page = 1, status = TASK_STATUSES.PENDING } =
      await request.validateUsing(getTasksValidator)
    const userId = auth.user!.id

    const tasks =
      status === TASK_STATUSES.COMPLETED
        ? await Task.query()
            .withScopes((scopes) => scopes.completedFor(userId))
            .paginate(page, PER_PAGE)
        : await Task.query()
            .withScopes((scopes) => scopes.pendingFor(userId))
            .paginate(page, PER_PAGE)

    if (page > tasks.lastPage) {
      return response.redirect().withQs({ status, page: tasks.lastPage }).toRoute('tasks.index')
    }

    return inertia.render('tasks/Index', {
      status,
      tasks: TaskTransformer.paginate(tasks.all(), tasks.getMeta()),
    })
  }

  async create({ inertia }: HttpContext) {
    return inertia.render('tasks/Create', {})
  }

  async store({ request, response, session, auth }: HttpContext) {
    const { title, description } = await request.validateUsing(createTaskValidator)

    await Task.create({
      title,
      description,
      userId: auth.user!.id,
    })

    session.flash('success', "You've created the task successfully!")

    return response.redirect().toRoute('tasks.index')
  }

  async show({ params, bouncer, inertia }: HttpContext) {
    const task = await Task.findOrFail(params.id)

    await bouncer.with(TaskPolicy).authorize('view', task)

    return inertia.render('tasks/Show', { task: TaskTransformer.transform(task) })
  }

  async edit({ inertia, params, bouncer }: HttpContext) {
    const task = await Task.findOrFail(params.id)

    await bouncer.with(TaskPolicy).authorize('edit', task)

    return inertia.render('tasks/Edit', { task: TaskTransformer.transform(task) })
  }

  async update({ params, request, bouncer, session, response }: HttpContext) {
    const task = await Task.findOrFail(params.id)

    await bouncer.with(TaskPolicy).authorize('edit', task)

    const { title, description } = await request.validateUsing(updateTaskValidator)

    await task.merge({ title, description }).save()

    session.flash('success', "You've updated the task successfully!")

    return response.redirect().toRoute('tasks.show', { id: task.id })
  }

  async complete({ params, bouncer, session, response }: HttpContext) {
    const task = await Task.findOrFail(params.id)

    await bouncer.with(TaskPolicy).authorize('complete', task)

    if (task.completed) {
      session.flash('error', 'Task is already completed!')

      return response.redirect().back()
    }

    await task.merge({ completedAt: DateTime.now() }).save()

    session.flash('success', "You've completed the task successfully!")

    return response.redirect().back()
  }

  async reopen({ params, bouncer, session, response }: HttpContext) {
    const task = await Task.findOrFail(params.id)

    await bouncer.with(TaskPolicy).authorize('reopen', task)

    if (task.pending) {
      session.flash('error', 'Task is already reopened!')

      return response.redirect().back()
    }

    await task.merge({ completedAt: null }).save()

    session.flash('success', "You've reopened the task successfully!")

    return response.redirect().back()
  }

  async destroy({ params, bouncer, session, response }: HttpContext) {
    const task = await Task.findOrFail(params.id)

    await bouncer.with(TaskPolicy).authorize('delete', task)

    await task.delete()

    session.flash('success', "You've deleted the task successfully!")

    return response.redirect().toRoute('tasks.index')
  }
}
