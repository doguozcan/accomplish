import vine from '@vinejs/vine'

export const createTaskValidator = vine.create({
  content: vine.string().minLength(3).maxLength(255),
})

export const updateTaskValidator = vine.create({
  content: vine.string().minLength(3).maxLength(255).optional().requiredIfMissing('completed'),
  completed: vine.boolean().optional(),
})
