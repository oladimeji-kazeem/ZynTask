"use client"

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { api } from "@/lib/api"

export interface Task {
  id: number
  title: string
  done: boolean
}

export const useTasks = () =>
  useQuery<Task[]>({
    queryKey: ["tasks"],
    queryFn: async () => (await api.get("/api/tasks/")).data,
  })

export const useCreateTask = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (newTask: { title: string }) => api.post("/api/tasks/", newTask),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tasks"] }),
  })
}

export const useToggleTask = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (task: Task) =>
      api.patch(`/api/tasks/${task.id}/`, { done: !task.done }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tasks"] }),
  })
}

export const useDeleteTask = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => api.delete(`/api/tasks/${id}/`),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["tasks"] }),
  })
}
