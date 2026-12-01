import Task from '#models/task'
import TaskTransformer from '#transformers/task_transformer'
import { createTaskValidator, updateTaskValidator } from '#validators/task'
import type { HttpContext } from '@adonisjs/core/http'

export default class TasksController {
  async index({ inertia }: HttpContext) {
    const tasks = await Task.query().orderBy('createdAt', 'desc')

    return inertia.render('tasks/index', { tasks: TaskTransformer.transform(tasks) })
  }

  async create({ inertia }: HttpContext) {
    return inertia.render('tasks/create', {})
  }

  async store({ request, response, auth, session }: HttpContext) {
    const payload = await request.validateUsing(createTaskValidator)

    const user = auth.getUserOrFail()

    await Task.create({ content: payload.content, userId: user.id })

    session.flash('success', 'Task created successfully!')

    response.redirect().toRoute('tasks.index')
  }

  async show({ params, inertia }: HttpContext) {
    const task = await Task.findOrFail(params.id)

    return inertia.render('tasks/show', {
      task: TaskTransformer.transform(task),
    })
  }

  async edit({ params, inertia }: HttpContext) {
    const task = await Task.findOrFail(params.id)

    return inertia.render('tasks/edit', { task: TaskTransformer.transform(task) })
  }

  async update({ params, request, response, session }: HttpContext) {
    const task = await Task.findOrFail(params.id)

    const payload = await request.validateUsing(updateTaskValidator)

    await task.merge(payload).save()

    if (!payload.content) {
      return response.redirect().back()
    }

    session.flash('success', 'Task updated successfully!')

    response.redirect().toRoute('tasks.show', { id: params.id })
  }

  async destroy({ params, response, session }: HttpContext) {
    const task = await Task.findOrFail(params.id)

    await task.delete()

    session.flash('success', 'Task deleted successfully!')

    response.redirect().toRoute('tasks.index')
  }
}
