export default function FormInputs() {
    return (
        <>
            <div className="form mb-5">
                <div className="inputs w-full flex flex-wrap gap-2.5 mb-2.5">
                    <input
                        type="text"
                        id="taskName"
                        placeholder="Task Name"
                        className="form-control flex-[1_1_200px] p-2.5 bg-slate-800 border-none text-white rounded-md outline-none placeholder:text-slate-500 focus:text-slate-500 focus:bg-slate-800"
                    />
                    <input
                        type="text"
                        id="taskDesc"
                        placeholder="Task Description"
                        className="form-control flex-[1_1_200px] p-2.5 bg-slate-800 border-none text-white rounded-md outline-none placeholder:text-slate-500 focus:text-slate-500 focus:bg-slate-800"
                    />
                </div>
                <button
                    id="addUpdateTask"
                    className="w-full px-3.75 py-2.5 border-none bg-green-500 text-black rounded-md cursor-pointer"></button>
            </div>
        </>
    );
}
