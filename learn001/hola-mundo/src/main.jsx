// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
//  import './index.css'
 import './css/TicTacToe.css'


import React from 'react'
import ReactDOM from 'react-dom/client'

// import {App} from './App.jsx';
import { TicTacToe } from './TicTacToe.jsx';

// createRoot(document.getElementById('root')).render(<button>Hola btn</button>)
const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <TicTacToe />
  </React.StrictMode>
);