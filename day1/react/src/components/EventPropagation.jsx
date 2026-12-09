
export const EventPropagation = () => {
    const grandParentEvent = () => {
        console.log('Grand Parent click');
    }

    const parentEvent = (event) => {

        // event.stopPropagation()

        console.log('Parent click');
    }

    const childEvent = (event) => {
        console.log(event);

        // event.stopPropagation()  //! If want to stop calling parent and grandparent event
        console.log('Child click');
    }

    return (
        <>
            <div
                onClickCapture={grandParentEvent}

                //? onClickCapture for capturing maens reverse like grandparent ---> parent ---> child

                className="bg-blue-100 border-2 border-blue-600 rounded-2xl p-10 m-5 text-center"
            >
                <h2 className="text-xl font-bold text-blue-800 mb-4">
                    Grandparent
                </h2>

                <div
                    onClickCapture={parentEvent}
                    className="bg-green-100 border-2 border-green-600 rounded-xl p-8"
                >
                    <h2 className="text-lg font-semibold text-green-800 mb-4">
                        Parent
                    </h2>

                    <button
                        onClickCapture={childEvent}
                        className="bg-pink-500 hover:bg-pink-600 text-white font-bold px-6 py-3 rounded-lg border-2 border-pink-700 cursor-pointer transition duration-200"
                    >
                        Click Me
                    </button>
                </div>
            </div>
        </>
    );
};
