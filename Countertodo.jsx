import { useState } from "react";

import {

useSelector,
useDispatch

}

from "react-redux";

import {

increment,
decrement

}

from "./counterslice";

import {

addTodo,
toggleTodo

}

from "./todoslice";

import "./App.css";

function Countertodo(){

const [task,setTask]=
useState("");

const count=
useSelector(
state=>
state.counter.count
);

const todos=
useSelector(
state=>
state.todos
);

const dispatch=
useDispatch();

function handleAdd(){

if(task==="")
return;

dispatch(
addTodo(task)
);

setTask("");

}

return(

<div className="container">

<h1>

Counter:
{count}

</h1>

<button
onClick={()=>
dispatch(
increment()
)
}
>

+

</button>

<button
onClick={()=>
dispatch(
decrement()
)
}
>

-

</button>

<hr/>

<input

type="text"

placeholder="Enter task"

value={task}

onChange={(e)=>

setTask(
e.target.value
)

}

/>

<button
onClick={handleAdd}
>

Add Todo

</button>

{

todos.map((todo)=>(

<div
key={todo.id}
className="todo"
>

<h3>

{todo.text}

</h3>

<button

onClick={()=>

dispatch(
toggleTodo(
todo.id
)
)

}

>

{

todo.done

?

"Done"

:

"Pending"

}

</button>

</div>

))

}

</div>

);

}

export default Countertodo;