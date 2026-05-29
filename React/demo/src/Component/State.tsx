import { useState } from 'react'

function State() {

  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Count = {count}</h1>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </>
  )
}

export default State