import { useEffect, useRef, useState } from "react";
import FilterBtns from "./FilterBtns";
import TasksTable from "./TasksTable";

export default function FormInputs() {
    const [tasks, setTasks] = useState(() => {
        const savedTasks = localStorage.getItem("tasks");

        return savedTasks ? JSON.parse(savedTasks) : [];
    });

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    let taskNameInput = useRef();
    let taskDescInput = useRef();

    function addTasks() {
        let task = {
            taskName: taskNameInput.current.value,
            taskDesc: taskDescInput.current.value,
            taskStatus: false,
        };

        setTasks([...tasks, task]);

        taskNameInput.current.value = "";
        taskDescInput.current.value = "";
    }

    const [editingIndex, setEditingIndex] = useState(null);
    function startEdit(index) {
        taskNameInput.current.value = tasks[index].taskName;
        taskDescInput.current.value = tasks[index].taskDesc;

        setEditingIndex(index);
    }

    function editTask() {
        const copy = [...tasks];

        copy[editingIndex] = {
            ...copy[editingIndex],
            taskName: taskNameInput.current.value,
            taskDesc: taskDescInput.current.value,
        };

        setTasks(copy);

        setEditingIndex(null);

        taskNameInput.current.value = "";
        taskDescInput.current.value = "";
    }

    const [filter, setFilter] = useState("all");
    const displayedTasks = tasks.filter((task) => {
        if (filter === "completed") return task.taskStatus;
        if (filter === "waiting") return !task.taskStatus;
        return true;
    });

    return (
        <>
            <div className="form mb-5">
                <div className="inputs w-full flex flex-wrap gap-2.5 mb-2.5">
                    <input
                        ref={taskNameInput}
                        type="text"
                        id="taskName"
                        placeholder="Task Name"
                        className="form-control flex-[1_1_200px] p-2.5 bg-slate-800 border-none text-white rounded-md outline-none placeholder:text-slate-500 focus:text-slate-500 focus:bg-slate-800"
                    />
                    <input
                        ref={taskDescInput}
                        type="text"
                        id="taskDesc"
                        placeholder="Task Description"
                        className="form-control flex-[1_1_200px] p-2.5 bg-slate-800 border-none text-white rounded-md outline-none placeholder:text-slate-500 focus:text-slate-500 focus:bg-slate-800"
                    />
                </div>
                <button
                    className={`w-full px-3.75 py-2.5 border-none text-black rounded-md cursor-pointer ${editingIndex === null ? "bg-green-500" : "bg-amber-400"}`}
                    onClick={() => {
                        if (editingIndex === null) {
                            addTasks();
                        } else {
                            editTask();
                        }
                    }}>
                    {editingIndex === null ? "Add New Task" : "Update Task"}
                </button>
            </div>
            <FilterBtns setFilter={setFilter} setTasks={setTasks} />
            <TasksTable tasks={displayedTasks} setTasks={setTasks} startEdit={startEdit} />
        </>
    );
}
