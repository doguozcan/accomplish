import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'tasks'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id')
      table.integer('user_id').unsigned().references('users.id').onDelete('CASCADE')
      table.string('title', 100).notNullable()
      table.string('description', 1000).nullable()
      table.timestamps()
      table.timestamp('completed_at').nullable()
      table.index(['user_id', 'completed_at', 'created_at'])
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
