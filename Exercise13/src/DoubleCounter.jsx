import { useReducer } from "react";

const intialState = {counterA: 0, counterB: 0};

const reducer = (state, action) => {
    switch(action.type){
        case 'increment_A':
            return {...state, counterA: state.counterA + 1};
        case 'decrement_A':
            return {...state, counterA: state.counterA -1};
        case 'increment_B':
            return {...state, counterB: state.counterB + 1};
        case 'decrement_B':
            return {...state, counterB: state.counterB -1};
        case 'reset':
            return intialState;

    default:
        return state;
    }

}

const DoubleCounter = () => {
    const [state, dispatch] = useReducer(reducer, intialState);
    return (
        <div>
            <h1>Count A:{state.counterA} </h1>
            <button onClick={()=>dispatch({type: 'increment_A'})}> + A</button>
            <button onClick={()=> dispatch({type: 'decrement_A'})} disabled ={state.counterA === 0}>- A</button><br/>

            <h1>Count B: {state.counterB}</h1>
            <button onClick={()=>dispatch({type: 'increment_B'})}> + B</button>
            <button onClick={()=>dispatch({type: 'decrement_B'})} disabled ={state.counterB === 0}> - B</button><br />
            <button onClick={()=> dispatch({type: 'reset'})}>Reset Both</button>
        </div>
    )

}
export default DoubleCounter;