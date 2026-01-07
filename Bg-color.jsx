import React from "react";

function BgColor() {

    const[color, setColor] = React.useState("olive");

    return (
        <div className="w-full h-screen duration-200" style={{backgroundColor: color}}>
            <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
                <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl">
                    <button
                    onClick={() => setColor('red')} className="outline-none px-3 py-1 rounded-full bg-red-500 text-white">RED
                    </button>
                    <button
                    onClick={() => setColor('green')} className="outline-none px-3 py-1 rounded-full bg-green-500 text-white">GREEN
                    </button>
                    <button
                    onClick={() => setColor('black')} className="outline-none px-3 py-1 rounded-full bg-black text-white">BLACK
                    </button>
                </div>
            </div>
        </div>
    )
}

export default BgColor;