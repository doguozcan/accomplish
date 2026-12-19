import vine from '@vinejs/vine'
import { DESCRIPTION_MAX_LENGTH, TASK_STATUSES, TITLE_MAX_LENGTH } from '#shared/constants/task'

export const createTaskValidator = vine.create({
  title: vine.string().minLength(1).maxLength(TITLE_MAX_LENGTH),
  description: vine.string().maxLength(DESCRIPTION_MAX_LENGTH).optional().nullable(),
})

export const updateTaskValidator = vine.create(createTaskValidator.schema.clone())

export const getTasksValidator = vine.create({
  page: vine.number().min(1).optional(),
  status: vine.enum(TASK_STATUSES).optional(),
})
