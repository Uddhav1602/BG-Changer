import { useState } from 'react'
import './App.css'
import Card from './components/Card.jsx'
import BgColor from './components/Bg-color.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <h1 className='text-3xl bg-green-500 p-3 rounded'>Vite with Tailwind</h1>
      <Card name="Uddhav" work="Developer" year="2024" />
      <Card name="Alice" work="Designer" year="2023" />
      <Card name="Bob" work="Manager" year="2022" /> */}
      <BgColor />
    </>
  )
}

export default App
