import { useState } from "react"

export default function Counter() {
    const [count, setCount] = useState(0)


const countHandle = ()=>{
    // console.log('click me');
    // setCount(5)
    const newCount = count + 1;
    setCount(newCount)
    
}

    const counterStyle = {
        border: '2px solid red',
        margin: '10px'

    }

    return (

        <div style={counterStyle}>
            <h3>count : {count}</h3>
            <button onClick={countHandle}>Add</button>
        </div>
    )
}

// react dev state 