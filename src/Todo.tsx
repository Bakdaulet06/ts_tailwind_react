import { useState } from "react";

interface Task {
  title: string;
  done: boolean;
  editState: boolean;
}

const bgClasses: Record<string, string> = {
  green: "bg-green-500",
  red: "bg-red-500",
  blue: "bg-blue-500",
};

const textClasses: Record<string, string> = {
  white: "text-white",
};

type ButtonProps = {
  onClick: () => void;
  text: string;
  bgColor: string;
  textColor: string;
};

function Button({ onClick, text, bgColor, textColor }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`${bgClasses[bgColor]} ${textClasses[textColor]} px-3 py-1 rounded-xl cursor-pointer`}
    >
      {text}
    </button>
  );
}

type InputProps = {
  placeHolder: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  value: string;
};

function Input({ placeHolder, onChange, value }: InputProps) {
  return (
    <input
      type="text"
      value={value}
      onChange={onChange}
      placeholder={placeHolder}
      className="
        w-[500px]
        rounded-lg
        border
        border-gray-300
        bg-white
        px-4
        py-2
        text-sm
        text-gray-900
        placeholder-gray-400
        shadow-sm
        transition
        duration-200
        focus:border-blue-500
        focus:outline-none
        focus:ring-2
        focus:ring-blue-500/20
      "
    />
  );
}

export default function Todo() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [tasksToShow, setTasksToShow] = useState<"All" | "ToDo" | "Done">("All");

  const handleAddTask = () => {
    if (!title.trim()) return;

    setTasks(prev => [...prev, { title, done: false, editState: false }]);
    setTitle("");
  };

  const handleDeleteTask = (index: number) => {
    setTasks(prev => prev.filter((_, i) => i !== index));
  };

  const handleEditTask = (index: number) => {
    setTasks(prev =>
      prev.map((task, i) =>
        i === index ? { ...task, editState: true } : task
      )
    );
  };

  const handleEditChange = (index: number, value: string) => {
    setTasks(prev =>
      prev.map((task, i) =>
        i === index ? { ...task, title: value } : task
      )
    );
  };

  const handleSaveTask = (index: number) => {
    setTasks(prev =>
      prev.map((task, i) =>
        i === index ? { ...task, editState: false } : task
      )
    );
  };

  const handleDoneTask = (index: number) => {
    setTasks(prev =>
      prev.map((task, i) =>
        i === index ? { ...task, done: !task.done } : task
      )
    );
  };

  const filteredTasks = tasks.filter(task => {
    if (tasksToShow === "All") return true;
    if (tasksToShow === "ToDo") return !task.done;
    if (tasksToShow === "Done") return task.done;
    return true;
  });

  return (
    <div className="mx-auto w-full flex flex-col gap-10">
      {/* Add Task */}
      <div className="flex items-center gap-10">
        <Input
          placeHolder="New Task..."
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <Button
          text="Add"
          bgColor="green"
          textColor="white"
          onClick={handleAddTask}
        />
      </div>

      {/* Filter */}
      <div className="flex gap-5">
        <button onClick={() => setTasksToShow("All")}>All</button>
        <button onClick={() => setTasksToShow("ToDo")}>ToDo</button>
        <button onClick={() => setTasksToShow("Done")}>Done</button>
      </div>

      {/* Tasks */}
      <div className="flex flex-col gap-5">
        {filteredTasks.map((task, index) => (
          <div
            key={index}
            className="flex items-center justify-between w-[500px]"
          >
            {task.editState ? (
              <>
                <Input
                  placeHolder="Edit task..."
                  value={task.title}
                  onChange={e =>
                    handleEditChange(index, e.target.value)
                  }
                />
                <Button
                  text="Save"
                  bgColor="green"
                  textColor="white"
                  onClick={() => handleSaveTask(index)}
                />
              </>
            ) : (
              <>
                <p
                  className={
                    task.done ? "line-through text-gray-400" : ""
                  }
                >
                  {task.title}
                </p>
                <Button
                  text="Edit"
                  bgColor="blue"
                  textColor="white"
                  onClick={() => handleEditTask(index)}
                />
              </>
            )}

            <input
              type="checkbox"
              checked={task.done}
              onChange={() => handleDoneTask(index)}
            />

            <Button
              text="Delete"
              bgColor="red"
              textColor="white"
              onClick={() => handleDeleteTask(index)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
