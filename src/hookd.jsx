import { useState } from "react";
export function toggle () {
    const [toggle, setToggle] = useState (false);
    function handleToggle () {
        setToggle(!toggle);
    }
    return { toggle, handleToggle}
}

export function useCounter() {
    const [countValue, setCountValue] = useState(0);
    
    function increment () {
        setCountValue{countValue + 1};
    }
    function decrement () {
        setCountValue{countValue - 1};
        
    }
}