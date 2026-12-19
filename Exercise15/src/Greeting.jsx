import { useContext } from "react";
import LanguageContex from "./LanguageContex";

const Greeting = () => {

    const greeting = useContext(LanguageContex);

    const grt = {
        eng: 'Hello',
        esp: '!Hola'
    }
    return <h1>{grt[greeting]}</h1>

}
export default Greeting;