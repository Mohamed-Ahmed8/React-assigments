import LanguageContex from "./LanguageContex";
import Greeting from "./Greeting";

import { useState } from "react";

const App = () => {
  const [language, setLanguage] = useState('eng');

  const toggle = () => {
    setLanguage((prevLanguage)=> prevLanguage === 'eng' ? 'esp' : 'eng');
  }

  return(
    <LanguageContex.Provider value= {language}>
      <button onClick={toggle}>
        Switch to {language === 'eng' ? 'Spanish' : 'English'}
      </button>
      <Greeting />
    </LanguageContex.Provider>
  )

}
export default App;