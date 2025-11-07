import React, { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

class Greeting  extends React.Component {
  render() {
    return <h1>Hello, {this.props.name}!</h1>;
  }
}


class Message  extends React.Component {
  render() {
    return(
       <button type='button' onClick={() => {this.props.ms = 'Не тикай тут мені😡😡😡'}}>{this.props.ms}</button>
      )
  }
}

Message.defaultProps = {
  ms: 'Натисни мене😇😇😇'
}

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Message />
    <Greeting name="Admin" />
    </>
  )
}

export default App
