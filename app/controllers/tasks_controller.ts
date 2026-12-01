import Task from '#models/task'
import TaskPolicy from '#policies/task_policy'
import TaskTransformer from '#transformers/task_transformer'
import { createTaskValidator, updateTaskValidator } from '#validators/task'
import type { HttpContext } from '@adonisjs/core/http'

export default class TasksController {
  async index({ inertia, auth }: HttpContext) {
    const user = auth.getUserOrFail()

    const tasks = await user.related('tasks').query().orderBy('createdAt', 'desc')

    return inertia.render('tasks/index', { tasks: TaskTransformer.transform(tasks) })
  }

  async create({ inertia }: HttpContext) {
    return inertia.render('tasks/create', {})
  }

  async store({ request, response, auth, session }: HttpContext) {
    const payload = await request.validateUsing(createTaskValidator)

    const user = auth.getUserOrFail()

    await user.related('tasks').create({ content: payload.content })

    session.flash('success', 'Task created successfully!')

    response.redirect().toRoute('tasks.index')
  }

  async show({ params, inertia, bouncer }: HttpContext) {
    const task = await Task.findOrFail(params.id)

    await bouncer.with(TaskPolicy).authorize('show', task)

    return inertia.render('tasks/show', {
      task: TaskTransformer.transform(task),
    })
  }

  async edit({ params, inertia, bouncer }: HttpContext) {
    const task = await Task.findOrFail(params.id)

    await bouncer.with(TaskPolicy).authorize('edit', task)

    return inertia.render('tasks/edit', { task: TaskTransformer.transform(task) })
  }

  async update({ params, request, response, session, bouncer }: HttpContext) {
    const task = await Task.findOrFail(params.id)

    await bouncer.with(TaskPolicy).authorize('update', task)

    const payload = await request.validateUsing(updateTaskValidator)

    await task.merge(payload).save()

    if (!payload.content) {
      return response.redirect().back()
    }

    session.flash('success', 'Task updated successfully!')

    response.redirect().toRoute('tasks.show', { id: params.id })
  }

  async destroy({ params, response, session, bouncer }: HttpContext) {
    const task = await Task.findOrFail(params.id)

    await bouncer.with(TaskPolicy).authorize('destroy', task)

    await task.delete()

    session.flash('success', 'Task deleted successfully!')

    response.redirect().toRoute('tasks.index')
  }
}
