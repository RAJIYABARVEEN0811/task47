import { createSlice } from "@reduxjs/toolkit";

const todosSlice=createSlice({

name:"todos",

initialState:[],

reducers:{

addTodo:(state,action)=>{

state.push({

id:Date.now(),

text:action.payload,

done:false

});

},

toggleTodo:(state,action)=>{

const todo=

state.find(

item=>

item.id===action.payload

);

if(todo){

todo.done=
!todo.done;

}

}

}

});

export const {

addTodo,

toggleTodo

}=todosSlice.actions;

export default todosSlice.reducer;