import '@adonisjs/inertia/types'

import type { VNodeProps, AllowedComponentProps, ComponentInstance } from 'vue'

type ExtractProps<T> = Omit<
  ComponentInstance<T>['$props'],
  keyof VNodeProps | keyof AllowedComponentProps
>

declare module '@adonisjs/inertia/types' {
  export interface InertiaPages {
    'auth/sign-in': ExtractProps<(typeof import('../../inertia/pages/auth/sign-in.vue'))['default']>
    'auth/sign-up': ExtractProps<(typeof import('../../inertia/pages/auth/sign-up.vue'))['default']>
    'dashboard': ExtractProps<(typeof import('../../inertia/pages/dashboard.vue'))['default']>
    'errors/not_found': ExtractProps<(typeof import('../../inertia/pages/errors/not_found.vue'))['default']>
    'errors/server_error': ExtractProps<(typeof import('../../inertia/pages/errors/server_error.vue'))['default']>
    'home': ExtractProps<(typeof import('../../inertia/pages/home.vue'))['default']>
    'tasks/create': ExtractProps<(typeof import('../../inertia/pages/tasks/create.vue'))['default']>
    'tasks/edit': ExtractProps<(typeof import('../../inertia/pages/tasks/edit.vue'))['default']>
    'tasks/index': ExtractProps<(typeof import('../../inertia/pages/tasks/index.vue'))['default']>
    'tasks/show': ExtractProps<(typeof import('../../inertia/pages/tasks/show.vue'))['default']>
  }
}
