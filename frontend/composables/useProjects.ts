import { fallbackProjects, type Project } from '~/data/projects'

export const useProjects = async () => {
  const { public: { apiBase } } = useRuntimeConfig()
  const { data } = await useFetch<{ data: Project[] }>(`${apiBase}/projects`, {
    key: 'projects',
    default: () => null,
    server: true,
  })
  // Jika API belum tersedia, pakai data cadangan
  return computed<Project[]>(() => (data.value?.data?.length ? data.value.data : fallbackProjects))
}
