import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

const extra = "or Suck Me"      

const reactElement = React.createElement(
  'h1',
  {props:null},
  "Click Me ",
  extra
)

ReactDOM.createRoot(document.getElementById('root')).render(
  // <React.StrictMode>
  //   <App />
  // </React.StrictMode>,
  reactElement
)
