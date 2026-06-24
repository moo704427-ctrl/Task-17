import { BsListTask } from "react-icons/bs";
import { MdDelete, MdModeEdit } from "react-icons/md";

export default function TasksTable({ tasks, setTasks, startEdit }) {
    function deleteTask(selectedIndex) {
        const copy = [...tasks];
        copy.splice(selectedIndex, 1);
        setTasks(copy);
    }

    function editStatus(selectedIndex) {
        const copy = [...tasks];
        copy[selectedIndex].taskStatus = !copy[selectedIndex].taskStatus;
        setTasks(copy);
    }

    return (
        <>
            <div className="table-wrapper w-full overflow-x-auto rounded-[10px]">
                <table className="w-full bg-slate-800 rounded-[10px] overflow-hidden table-fixed max-[768px]:min-w-162.5 max-[480px]:min-w-150">
                    <thead className="bg-slate-700">
                        <tr>
                            <th className="p-3.5 text-center font-bold wrap-break-word">Task Number</th>
                            <th className="p-3.5 text-center font-bold wrap-break-word">Task Name</th>
                            <th className="p-3.5 text-center font-bold wrap-break-word">Task Description</th>
                            <th className="p-3.5 text-center font-bold wrap-break-word">Task Status</th>
                            <th className="p-3.5 text-center font-bold wrap-break-word">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tasks.map((task, index) => {
                            return (
                                <tr key={index} className="border-t border-slate-700 hover:bg-[#273449]">
                                    <td className="p-3.5 text-center wrap-break-word">{index + 1}</td>
                                    <td className="p-3.5 text-center wrap-break-word">{task.taskName}</td>
                                    <td className="p-3.5 text-center wrap-break-word">{task.taskDesc}</td>
                                    <td
                                        className={`p-3.5 text-center wrap-break-word ${task.taskStatus ? "text-success" : "text-warning"} `}>
                                        {task.taskStatus ? "Completed" : "Waiting"}
                                    </td>
                                    <td className="p-3.5 text-center wrap-break-word flex flex-wrap gap-3">
                                        <button
                                            className="edit-status btn btn-primary flex-1 border-none px-2.5 py-1.5 rounded-[5px] cursor-pointer"
                                            onClick={() => editStatus(index)}>
                                            <BsListTask size={26} />
                                        </button>
                                        <button
                                            className="edit-task btn btn-warning flex-1 border-none px-2.5 py-1.5 rounded-[5px] cursor-pointer"
                                            onClick={() => startEdit(index)}>
                                            <MdModeEdit size={26} />
                                        </button>
                                        <button
                                            className="delete-task btn btn-danger flex-1 border-none px-2.5 py-1.5 rounded-[5px] cursor-pointer"
                                            onClick={() => deleteTask(index)}>
                                            <MdDelete size={26} />
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </>
    );
}
