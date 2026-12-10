import type { App, Plugin } from 'vue'

/** 给 SFC 挂载 install，支持 app.use(Component) */
export type SFCWithInstall<T> = T & Plugin

export function withInstall<T extends { name?: string }>(component: T, name?: string): SFCWithInstall<T> {
  const target = component as SFCWithInstall<T>
  target.install = (app: App): void => {
    const registeredName = name ?? (component as { name?: string }).name
    if (registeredName) app.component(registeredName, component as never)
  }
  return target
}
