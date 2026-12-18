export const intialState ={
step: 1,
firstName: '',
lastName: '',
email: '',
phone: ''
}

 export const reducer = (state, action) => {
    switch(action.type){
        case 'update': 
          return {...state, [action.field]: action.value};
        case 'nextStep':
            return {...state, step: state.step + 1};
        case 'prevStep':
            return {...state, step: state.step -1};
        case 'reset':
            return intialState;
     default:
        return state;

    }
}
