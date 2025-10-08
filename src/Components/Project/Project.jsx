import React, { useEffect } from "react";
import keys from "./../Keys";



const Project = (props) => {
    let { code, letter, sound, name } = props.keysDetails
    // console.log(letter);



    return (
        <div className="container mx-auto">
            <div className="row ">
                <div className=" border-2 text-center p-7 m-7 " >
                    <div className="key" data-key={code} >
                        <kbd className="w-10 text-4xl font-bold">{letter} </kbd>
                        <span className="block">{name}</span>
                    </div>
                </div>

            </div>

        </div>

    )
}

export default Project;
