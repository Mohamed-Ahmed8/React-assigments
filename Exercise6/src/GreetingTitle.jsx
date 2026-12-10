import { useEffect } from "react";
import { useState } from "react";

const GreetingTitle = ()=>{
    const [name, SetName] = useState('');
    const [greeting, setGreeting] = useState('Hello');

    useEffect(()=>{
        if(!name){
            document.title = 'Welcome';
        }else{
            document.title = `${greeting}, ${name}`;
        }

    },[greeting,name])
    return (
        <div>
                 <h2>Enter Your Name</h2>
        <input type="text" value={name} onChange={(e)=>SetName(e.target.value)} />

        <h3>Greeting</h3>
        <input type="text" name="" id="" value={greeting} onChange={(e)=>setGreeting(e.target.value)} />
        </div>

        
        
    )

}
export default GreetingTitle;