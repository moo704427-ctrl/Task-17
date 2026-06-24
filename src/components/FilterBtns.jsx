export default function FilterBtns() {
    return (
        <>
            <div className="flex flex-wrap justify-center items-center gap-3 my-6">
                <button className="btn btn-primary" id="all">
                    All Tasks
                </button>
                <button className="btn btn-success" id="completed">
                    Completed Tasks
                </button>
                <button className="btn btn-warning" id="waiting">
                    Waiting Tasks
                </button>
                <button className="btn btn-danger" id="clear">
                    Clear Tasks
                </button>
            </div>
        </>
    );
}
