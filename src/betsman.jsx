import { useState } from "react"



export default function BatsMan() {
const [runs, setRuns]= useState(0)

const handleSingles = ()=>{
const newSingles = runs + 1;
setRuns(newSingles);
}

    return (

        <div>
            <p>Name :  Rakib</p>
            <p>Scoure : {runs} </p>
            <button onClick={handleSingles}>singles</button>
            <button>Four</button>
            <button>Six</button>
        </div>
    )
}