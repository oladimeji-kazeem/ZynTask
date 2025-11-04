"use client"

import { useEffect } from "react"
import { useForm } from "react-hook-form"
import {
  useTasks,
  useCreateTask,
  useToggleTask,
  useDeleteTask,
} from "./hooks/useTasks"

export default function TasksPage() {
  // ✅ redirect if not authenticated
  useEffect(() => {
    if (typeof window !== "undefined" && !localStorage.getItem("access")) {
      window.location.href = "/login"
    }
  }, [])

  const { data: tasks, isLoading } = useTasks()
  const createTask = useCreateTask()
  const toggleTask = useToggleTask()
  const deleteTask = useDeleteTask()

  const { register, handleSubmit, reset } = useForm<{ title: string }>()

  const onSubmit = handleSubmit(async (values) => {
    await createTask.mutateAsync(values)
    reset()
  })

  if (isLoading) return <div className="text-center mt-10">Loading tasks...</div>

  return (
    <div className="max-w-lg mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold text-center mb-6">📝 Task Tracker</h1>

      <form onSubmit={onSubmit} className="flex gap-2">
        <input
          {...register("title", { required: true })}
          placeholder="Add new task..."
          className="flex-1 p-2 border rounded-md"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
        >
          Add
        </button>
      </form>

      <ul className="space-y-3">
        {tasks?.map((t) => (
          <li
            key={t.id}
            className="flex justify-between items-center bg-white shadow p-3 rounded-md"
          >
            <span
              onClick={() => toggleTask.mutate(t)}
              className={`cursor-pointer ${
                t.done ? "line-through text-gray-400" : ""
              }`}
            >
              {t.title}
            </span>
            <button
              onClick={() => deleteTask.mutate(t.id)}
              className="text-red-600 hover:underline"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
