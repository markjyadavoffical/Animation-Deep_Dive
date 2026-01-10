import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ModernLogin from './componets/Login'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ModernLogin/>
    </>
  )
}

export default App
