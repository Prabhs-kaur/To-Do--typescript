import { useRef } from "react";
import React from "react";


const NewTodo: React.FC <{onAddTodo: (text:string) => void}> = (props) => {                                     //form submission function 

const todoTextInputRef = useRef<HTMLInputElement>(null);

    const submitHandler = (event: React.FormEvent) =>{
        event.preventDefault();

        const enteredText= todoTextInputRef.current!.value;

        if (enteredText.trim().length===0){
            // throw error
            return;
        }
        props.onAddTodo(enteredText);


    }
    return (
        <form onSubmit={submitHandler}>
            <label htmlFor="text"> Todo Text</label>
        <input type="text" id="text" ref={todoTextInputRef} >
        <button> Add Todo</button>
        </input>
    </form>

    );
    
};

export default NewTodo;