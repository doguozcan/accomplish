import { UserFactory } from '#database/factories/user_factory'
import User from '#models/user'
import { BaseSeeder } from '@adonisjs/lucid/seeders'

export default class extends BaseSeeder {
  async run() {
    await User.create({ fullName: 'John Doe', email: 'johndoe@example.com', password: 'password' })
    await UserFactory.createMany(4)
  }
}
