export default function FilterBtns({ setFilter, setTasks }) {
    return (
        <>
            <div className="flex flex-wrap justify-center items-center gap-3 my-6">
                <button className="btn btn-primary" onClick={() => setFilter("all")} id="all">
                    All Tasks
                </button>
                <button className="btn btn-success" onClick={() => setFilter("completed")} id="completed">
                    Completed Tasks
                </button>
                <button className="btn btn-warning" onClick={() => setFilter("waiting")} id="waiting">
                    Waiting Tasks
                </button>
                <button className="btn btn-danger" onClick={() => setTasks([])} id="clear">
                    Clear Tasks
                </button>
            </div>
        </>
    );
}
