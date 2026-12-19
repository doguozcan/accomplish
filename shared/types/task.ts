import type { TASK_STATUSES } from '#shared/constants/task'

export type TaskStatus = (typeof TASK_STATUSES)[keyof typeof TASK_STATUSES]
