import { TaskFactory } from '#database/factories/task_factory'
import User from '#models/user'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  static environment = ['development']

  async run() {
    const users = await User.all()

    for (const user of users) {
      await TaskFactory.merge({ userId: user.id }).createMany(50)
      await TaskFactory.merge({ userId: user.id }).apply('completed').createMany(50)
    }
  }
}
