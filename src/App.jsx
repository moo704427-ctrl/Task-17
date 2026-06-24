import FilterBtns from "./components/FilterBtns";
import FormInputs from "./components/FormInputs";
import TasksTable from "./components/TasksTable";

export default function App() {
    return (
        <>
            <div className="min-h-screen font-sans bg-slate-900 text-gray-200 flex justify-center px-2.5 py-10 max-[480px]:px-2.5 max-[480px]:py-5">
                <div className="app w-[86%]">
                    <h1 className="text-center mb-5 max-[480px]:text-[22px]">Task Manager</h1>

                    <FormInputs />
                    <FilterBtns />
                    <TasksTable />
                </div>
            </div>
        </>
    );
}
