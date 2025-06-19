import { create } from 'zustand'

type GlobalStore = {
  openModal: string
  setOpenModal: (whichModal: string) => void
  loading: string
  setLoading: (whichLoading: string) => void
  isSidebarOpen: boolean
  setIsSidebarOpen: (isSidebarOpen: boolean) => void
}

/**
 * Global store using Zustand for managing application-wide state.
 *
 * This store manages two pieces of global state:
 * - `openModal`: A string representing the current modal being shown, if any.
 * - `loading`: A string indicating the current loading state, if applicable.
 *
 * It provides methods to update these states:
 * - `setOpenModal`: Updates the `openModal` state with the provided modal name.
 * - `setLoading`: Updates the `loading` state with the provided loading status.
 *
 * @example
 * // To set the current modal to "login":
 * globalStore.getState().setOpenModal('login');
 *
 * @example
 * // To indicate loading state as "fetching":
 * globalStore.getState().setLoading('fetching');
 */
export const globalStore = create<GlobalStore>()((set) => ({
  openModal: '',
  setOpenModal: (whichModal: string) => set({ openModal: whichModal }),
  loading: '',
  setLoading: (whichLoading: string) => set({ loading: whichLoading }),
  isSidebarOpen: false,
  setIsSidebarOpen: (isSidebarOpen: boolean) => set({ isSidebarOpen }),
}))
