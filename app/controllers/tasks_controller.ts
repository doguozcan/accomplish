import Task from '#models/task'
import TaskTransformer from '#transformers/task_transformer'
import { createTaskValidator } from '#validators/task'
import type { HttpContext } from '@adonisjs/core/http'

export default class TasksController {
  async index({ inertia }: HttpContext) {
    const tasks = await Task.query().orderBy('createdAt', 'desc')

    return inertia.render('tasks/index', { tasks: TaskTransformer.transform(tasks) })
  }

  /**
   * Display form to create a new record
   */
  async create({ inertia }: HttpContext) {
    return inertia.render('tasks/create', {})
  }

  /**
   * Handle form submission for the create action
   */
  async store({ request, response, auth, session }: HttpContext) {
    const payload = await request.validateUsing(createTaskValidator)

    const user = auth.getUserOrFail()

    await Task.create({ content: payload.content, userId: user.id })

    session.flash('success', 'Task created successfully!')

    response.redirect().toRoute('tasks.index')
  }

  /**
   * Show individual record
   */
  async show({ params }: HttpContext) {}

  /**
   * Edit individual record
   */
  async edit({ params }: HttpContext) {}

  /**
   * Handle form submission for the edit action
   */
  async update({ params, request }: HttpContext) {}

  /**
   * Delete record
   */
  async destroy({ params, response, session }: HttpContext) {
    const task = await Task.findOrFail(params.id)

    await task.delete()

    session.flash('success', 'Task deleted successfully!')

    response.redirect().toRoute('tasks.index')
  }
}
