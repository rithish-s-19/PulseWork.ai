import { useEffect, useState } from "react";
import { Button } from "./ui/button";

function Counter(){
    const[count,setcount]=useState(0);

    function increase(){
        setcount(count+1);
    }

    function decrease(){
        setcount(count-1);
    }
    useEffect(()=>{
        console.log("count updated");

},[count]);     

    return (
        <>
        <div className="flex-row bg-green-100 border h-30 p-4 m-4 rounded-xl">
        <h3>COUNTER APP</h3>
        
        
        <p>{count}</p>

        <Button onClick={increase} >
            increase
        </Button>

        <Button on onClick={decrease} >
            decrease
        </Button>
        </div>
        </>
    )
 }

 export default Counter