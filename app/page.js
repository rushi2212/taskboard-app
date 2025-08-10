import { getTasks } from "../lib/getTasks";
import { TaskForm } from "./components/TaskForm";

export default async function HomePage() {
  const tasks = await getTasks();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
      <div className="max-w-6xl w-full mx-auto bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Form Section */}
          <div className="flex flex-col justify-center">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent mb-4 text-center lg:text-left">
              Welcome to the Taskboard App
            </h1>
            <p className="text-lg text-gray-600 mb-8 text-center lg:text-left">
              Your one-stop solution for managing tasks efficiently.
            </p>
            <main>
              <TaskForm />
            </main>
          </div>

          {/* Right: Tasks Section */}
          <div>
            <h2 className="text-2xl font-bold mb-6 text-center text-blue-700">
              Tasks
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {tasks && tasks.length > 0 ? (
                tasks.map((task) => (
                  <div
                    key={task.id}
                    className="bg-gradient-to-r from-blue-100 via-purple-100 to-indigo-100 rounded-lg shadow-sm p-4 flex flex-col items-start border border-gray-200"
                  >
                    <p className="text-base font-semibold text-gray-800 mb-1 line-clamp-1">
                      {task.title}
                    </p>
                    {task.imageUrl && (
                      <img
                        src={task.imageUrl}
                        alt={task.title}
                        className="mt-1 rounded-md shadow border border-gray-200 w-full max-h-24 object-cover"
                      />
                    )}
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center py-8 text-gray-500">
                  <svg
                    className="mx-auto mb-4 w-12 h-12 text-blue-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  <p className="text-lg">
                    No tasks yet. Add your first task above!
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
