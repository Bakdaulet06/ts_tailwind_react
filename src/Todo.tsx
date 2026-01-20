import { useState } from "react";

interface Task {
  title: string;
  done: boolean;
}

interface TaskEditorProps {
  task: Task;
  onChange: (updatedTask: Task) => void;
}

const TaskEditor = ({ task, onChange }: TaskEditorProps) => {
  return (
    <div className="">
      <input
        type="text"
        value={task.title}
        onChange={(e) =>
          onChange({ ...task, title: e.target.value })
        }
        className=""
      />

      <input
        type="checkbox"
        checked={task.done}
        onChange={() =>
          onChange({ ...task, done: !task.done })
        }
      />
    </div>
  );
};

export default function Todo() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");

  const handleAddTask = () => {
    if (!title.trim()) return;

    setTasks((prev) => [...prev, { title, done: false }]);
    setTitle("");
  };

  const handleDeleteTask = (index: number) => {
    setTasks((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div>
      {/* Add Task */}
      <div>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="New task..."
        />
        <button
          onClick={handleAddTask}
        >
          Add
        </button>
      </div>

      {/* Task List */}
      <div>
        {tasks.map((task, index) => (
          <div
            key={index}
          >
            <TaskEditor
              task={task}
              onChange={(updatedTask) =>
                setTasks((prev) =>
                  prev.map((t, i) =>
                    i === index ? updatedTask : t
                  )
                )
              }
            />

            <button
              onClick={() => handleDeleteTask(index)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
