import { useReducer } from "react";
import { reducer, intialState } from "./Reducer";



const MultiStepForm = () => {
    const [state, dispatch] = useReducer(reducer, intialState);

    const updateHandle = (e) => {
        dispatch({
            type: 'update',
            field: e.target.name,
            value: e.target.value
        })


    }
    const resetForm = () => dispatch({type: 'reset'})
    const confirm = () => {
        alert('form Submited Successfully');
        resetForm('');
    }
    const valideteStep1 = ()=> {
        if(state.firstName.trim() === '' || state.lastName.trim === ''){
            alert('Please Enter First Name And Last Name');
            return false;

        }
        return true;

    }
    const valideteStep2 = () => {
        if(state.email.trim() === '' || state.phone.trim() === ''){
            alert('please Enter Email And Phone');
            return false
        }
        return true;
    }
    const handleNext = () => {
        if(state.step === 1 && !valideteStep1()) return
        if(state.step === 2 && !valideteStep2()) return
           
            
        
        dispatch({type: 'nextStep'})
    };
    return (
        <div>
            <h1>Multi Step Registration</h1>
            {state.step === 1 && (
                <div>
                    <h3>Step 1: Profile</h3>
                    <label> First Name:

                        <input type="text"
                        name="firstName"
                        value={state.firstName}
                        onChange={updateHandle}
                        
                        />
                    </label> <br />
                    <label> Last Name:

                        <input type="text"
                        name="lastName"
                        value={state.lastName}
                        onChange={updateHandle}
                        
                        />
                    </label><br />
                    <button onClick={handleNext}>Next</button>

                </div>


            )}
            {
                state.step === 2 && (
                    <div>
                        <h3>Step 2: Contact Info</h3>
                        <label> Email:

                            <input type="text" 
                            name="email"
                            value={state.email}
                            onChange={updateHandle}
                            
                            />
                        </label> <br />
                        <label> Phone:
                            <input type="text" 
                            name="phone"
                            value={state.phone}
                            onChange={updateHandle}
                            
                            />
                        </label> <br />
                        <button onClick={()=> dispatch({type: 'prevStep'})}>Back</button>
                        <button onClick={handleNext}>Next</button>

                    </div>
                    
                    
                )
            }
            {
                state.step === 3 && (
                    <div>
                        <h3>Step 3: Review</h3>
                        <p>
                            <strong>First Name:</strong>{state.firstName}
                        </p>
                        <p>
                            <strong>Last Name:</strong>{state.lastName}
                        </p>
                        <p>
                            <strong>Email:</strong>{state.email}
                        </p>
                        <p>
                            <strong>Phone:</strong> {state.phone}
                        </p>
                        <button onClick={()=>dispatch({type: 'prevStep'})}>Back</button>
                        <button onClick={confirm}>Confirm</button>
                    </div>
                )
            }

        </div>
    )
}
export default MultiStepForm;