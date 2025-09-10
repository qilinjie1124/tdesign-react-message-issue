import { useState } from 'react'
import { Button, MessagePlugin } from 'tdesign-react';
import './App.css'

function App() {

  return (
    <>
      <div className="button-container">
        <Button
          onClick={() => {
            MessagePlugin.info('test MessagePlugin', 20 * 1000);
          }}
        >
          MessagePlugin
        </Button>
      </div>
    </>
  )
}

export default App
