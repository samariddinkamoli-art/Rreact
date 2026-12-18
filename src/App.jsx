import React from 'react'
import Btn from './Components/Button'

const App = () => {
  return (
    <div>
      <h1 className='w-40 h-20 text-center bg-amber-200 text-4xl m-auto text-cyan-400'>Hello</h1>
      <Btn variant="contained" color="success">Save</Btn>
      <Btn variant="outlined" color="info">Delete</Btn>
    </div>
  )
}

export default App
