import React from "react";
import Button form "./Button";

export function Modal () {
    const [toggleModal, setToggleModal] = useState9false;
    function handleToggleModal() {
        setToggleModal(!toggleModal);
    }
    return (
        <div>
        <Button onClick ={handleToggleModal}>Toggle Modal</Button>
        
        </div>
    )
}