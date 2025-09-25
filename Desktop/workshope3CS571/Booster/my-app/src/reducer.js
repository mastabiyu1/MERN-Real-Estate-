import React, { useReducer } from 'react';

const initialState = {
    n1: 0 ,
    n2: 0 ,
    operation: '', 
    result: 0 
 }

const reducer = (state = initialState, action) => {
    switch (action.type) {
        case "changeField" : return { ...state ,[action.field]:action.value }
        case "history": return { ...state, history: state.history.concat(action.current) };
        case "ADD" : return{ ...state, }
        default: return state;
    }
}

export default reducer



////////////////////////////////safty//////////////////////////
// import React, { useReducer } from 'react';

// const reducer = (state = initialState, action) => {
//     switch (action.type) {
//         case "SET-N1": return { ...state, n1: action.payload }
//         case "SET-N2": return { ...state, n2: action.payload }
//         case "history": return { ...state, history: state.history.concat(action.current) };
//         case "ADD": return { ...state, add: ("SET-N1") + ("SET-N2") };
//         case "SUBTRACT": return { ...state, subtract: state.current.n1 - state.concat.n2 };
//         case "MULTIPLY": return { ...state, multiply: state.concat.n1 * state.current.n2 };
//         case "DIVIDE": return { ...state, divide: state.current.n1 / state.current.n2 && state.current.n2 !== 0 };
//         case "SET_OPERATION": return { ...state, operation: '+'  };
//         case "SET_RESULT": return { ...state, result: "ADD" };
//         default: return state;
//     }
// }

// const initialState = {
//    history : [{ n1: 0 ,n2: 0 ,operation: '', result: 0 }]
// }
// export default reducer
///////////////////////////////////////////////////////
// const state = {
//     current: {n1: number, n2: number, operation: string, result: number}
//     history: [
//                {n1: number, n2: number, operation: string, result: number}, 
//                {n1: number, n2: number, operation: string, result: number}
//              ]
//     }  
//     ```
