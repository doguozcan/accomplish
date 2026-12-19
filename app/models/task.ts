import { TaskSchema } from '#database/schema'
import { belongsTo, scope } from '@adonisjs/lucid/orm'
import User from '#models/user'
import { type BelongsTo } from '@adonisjs/lucid/types/relations'

export default class Task extends TaskSchema {
  @belongsTo(() => User)
  declare user: BelongsTo<typeof User>

  static completedFor = scope((query, userId: number) => {
    query.where('user_id', userId).whereNotNull('completed_at').orderBy('completed_at', 'desc')
  })

  static pendingFor = scope((query, userId: number) => {
    query.where('user_id', userId).whereNull('completed_at').orderBy('created_at', 'desc')
  })

  get completed() {
    return this.completedAt !== null
  }

  get pending() {
    return this.completedAt === null
  }
}
