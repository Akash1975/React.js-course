import './App.css'
import { ReactUseEffect } from './components/Hooks/useEffect'
import CleanUpEffect from './components/Hooks/useEffect/CleanUpEffect'
import EffectChallenge from './components/Hooks/useEffect/EffectChallenge'
import NOtToFetchAPI from './components/Hooks/useEffect/NOtToFetchAPI'
import ContactForm from './components/Hooks/useState/ContactForm'
import { Counter } from './components/Hooks/useState/Index'
import { LoginForm } from './components/Hooks/useState/LoginForm'
import { Registeration } from './components/Hooks/useState/Registeration'
import Pokemon from './components/projects/Pokemon/pokemon'


export const App = () => {
  return (
    <>
      {/* <Counter/> */}

      {/* <Registeration/> */}

      {/* <LoginForm/> */}

      {/* <ContactForm/> */}

      {/* <ReactUseEffect/> */}

      {/* <EffectChallenge/> */}

      {/* <CleanUpEffect /> */}

      {/* <NOtToFetchAPI /> */}

      <Pokemon />

    </>
  )
}

export default App
