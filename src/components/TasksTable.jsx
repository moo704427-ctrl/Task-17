export default function TasksTable() {
    return (
        <>
            <div className="table-wrapper w-full overflow-x-auto rounded-[10px]">
                <table className="w-full bg-slate-800 rounded-[10px] overflow-hidden table-fixed max-[768px]:min-w-162.5 max-[480px]:min-w-150">
                    <thead className="bg-slate-700">
                        <th className="p-3.5 text-center font-bold wrap-break-word">Task Number</th>
                        <th className="p-3.5 text-center font-bold wrap-break-word">Task Name</th>
                        <th className="p-3.5 text-center font-bold wrap-break-word">Task Description</th>
                        <th className="p-3.5 text-center font-bold wrap-break-word">Task Status</th>
                        <th className="p-3.5 text-center font-bold wrap-break-word">Actions</th>
                    </thead>
                    <tbody></tbody>
                </table>
            </div>
        </>
    );
}
