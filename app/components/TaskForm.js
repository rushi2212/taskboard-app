"use client";
import { useActionState } from "react";
import { addTask } from "../../actions/addTask";
import { SubmitButton } from "../components/SubmitButton";

export function TaskForm() {
  const initialState = { error: null, success: null };
  const [state, formAction] = useActionState(addTask, initialState);

  return (
    <>
      <form
        action={formAction}
        encType="multipart/form-data"
        className="flex flex-col gap-4 mb-8"
      >
        <input
          type="text"
          placeholder="Task title"
          name="task"
          className="px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-gray-800 text-base shadow-sm"
        />
        <input
          type="file"
          name="image"
          accept="image/*"
          className="px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-gray-800 text-base shadow-sm"
        />
        <SubmitButton />
      </form>

      {state?.error && <p className="text-red-500">{state.error}</p>}
      {state?.success && <p className="text-green-500">{state.success}</p>}
    </>
  );
}
