/* eslint-disable prettier/prettier */
import type { AdonisEndpoint } from '@tuyau/core/types'
import type { Registry } from './schema.d.ts'
import type { ApiDefinition } from './tree.d.ts'

export type { Route, Path } from './schema.d.ts'

const placeholder: any = {}

const routes = {
  'home': {
    methods: ["GET","HEAD"],
    pattern: '/',
    tokens: [[0,"/"]],
    types: placeholder as Registry['home']['types'],
  },
  'registration.create': {
    methods: ["GET","HEAD"],
    pattern: '/sign-up',
    tokens: [[0,"sign-up"]],
    types: placeholder as Registry['registration.create']['types'],
  },
  'registration.store': {
    methods: ["POST"],
    pattern: '/sign-up',
    tokens: [[0,"sign-up"]],
    types: placeholder as Registry['registration.store']['types'],
  },
  'session.create': {
    methods: ["GET","HEAD"],
    pattern: '/sign-in',
    tokens: [[0,"sign-in"]],
    types: placeholder as Registry['session.create']['types'],
  },
  'session.store': {
    methods: ["POST"],
    pattern: '/sign-in',
    tokens: [[0,"sign-in"]],
    types: placeholder as Registry['session.store']['types'],
  },
  'tasks.index': {
    methods: ["GET","HEAD"],
    pattern: '/tasks',
    tokens: [[0,"tasks"]],
    types: placeholder as Registry['tasks.index']['types'],
  },
  'tasks.create': {
    methods: ["GET","HEAD"],
    pattern: '/tasks/create',
    tokens: [[0,"tasks"],[0,"create"]],
    types: placeholder as Registry['tasks.create']['types'],
  },
  'tasks.store': {
    methods: ["POST"],
    pattern: '/tasks',
    tokens: [[0,"tasks"]],
    types: placeholder as Registry['tasks.store']['types'],
  },
  'tasks.show': {
    methods: ["GET","HEAD"],
    pattern: '/tasks/:id',
    tokens: [[0,"tasks"],[1,"id"]],
    types: placeholder as Registry['tasks.show']['types'],
  },
  'tasks.edit': {
    methods: ["GET","HEAD"],
    pattern: '/tasks/:id/edit',
    tokens: [[0,"tasks"],[1,"id"],[0,"edit"]],
    types: placeholder as Registry['tasks.edit']['types'],
  },
  'tasks.update': {
    methods: ["PUT","PATCH"],
    pattern: '/tasks/:id',
    tokens: [[0,"tasks"],[1,"id"]],
    types: placeholder as Registry['tasks.update']['types'],
  },
  'tasks.destroy': {
    methods: ["DELETE"],
    pattern: '/tasks/:id',
    tokens: [[0,"tasks"],[1,"id"]],
    types: placeholder as Registry['tasks.destroy']['types'],
  },
  'tasks.complete': {
    methods: ["PATCH"],
    pattern: '/tasks/:id/complete',
    tokens: [[0,"tasks"],[1,"id"],[0,"complete"]],
    types: placeholder as Registry['tasks.complete']['types'],
  },
  'tasks.reopen': {
    methods: ["PATCH"],
    pattern: '/tasks/:id/reopen',
    tokens: [[0,"tasks"],[1,"id"],[0,"reopen"]],
    types: placeholder as Registry['tasks.reopen']['types'],
  },
  'session.destroy': {
    methods: ["POST"],
    pattern: '/sign-out',
    tokens: [[0,"sign-out"]],
    types: placeholder as Registry['session.destroy']['types'],
  },
} as const satisfies Record<string, AdonisEndpoint>

export { routes }

export const registry = {
  routes,
  $tree: {} as ApiDefinition,
}

declare module '@tuyau/core/types' {
  export interface UserRegistry {
    routes: typeof routes
    $tree: ApiDefinition
  }
}
