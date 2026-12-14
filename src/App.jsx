import './App.css'
import { useState } from 'react'

function App() {

    const [message, setMessage] = useState("The pipeline works :D!");

  return (
    <>
      <section>
        <h1>Jesse</h1>
        <input
          value={message}
          onChange={(e) =>
            setMessage(e.target.value)
          }
        />
        onChange={function(event) {
          setMessage(event.target.value);
        }}
      </section>
    </>
  )
}

export default App
