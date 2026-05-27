import { Provider }
from "react-redux";

import { store }
from "./Store";

import CounterTodo from "./Countertodo";
import "./App.css";

function App(){

return(

<Provider
store={store}
>

<CounterTodo/>

</Provider>

);

}

export default App;