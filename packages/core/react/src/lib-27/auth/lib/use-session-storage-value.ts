import { useSyncExternalStore } from 'react'

const subscribe = () => () => undefined
const getServerSnapshot = () => ''

export const useSessionStorageValue = (key: string) => {
  return useSyncExternalStore(
    subscribe,
    () => window.sessionStorage.getItem(key) ?? '',
    getServerSnapshot
  )
}
