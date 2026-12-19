/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  home: typeof routes['home']
  registration: {
    create: typeof routes['registration.create']
    store: typeof routes['registration.store']
  }
  session: {
    create: typeof routes['session.create']
    store: typeof routes['session.store']
    destroy: typeof routes['session.destroy']
  }
  tasks: {
    index: typeof routes['tasks.index']
    create: typeof routes['tasks.create']
    store: typeof routes['tasks.store']
    show: typeof routes['tasks.show']
    edit: typeof routes['tasks.edit']
    update: typeof routes['tasks.update']
    destroy: typeof routes['tasks.destroy']
    complete: typeof routes['tasks.complete']
    reopen: typeof routes['tasks.reopen']
  }
}
