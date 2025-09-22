import { useState } from 'react';
import Learner from './components/Learner';
import './App.css';












function App() {

  return (
    <>
      <h1>Learners</h1>
        <ul style={{listStyle: 'none'}}>
          <Learner />
        </ul>
    </>
  )
}

export default App
