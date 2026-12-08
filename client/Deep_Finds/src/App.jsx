import { useState, useEffect } from 'react'
import './App.css'
import status from './constants';

function App() {
  const [serverStatus, setServerStatus] = useState(status.CHECKING);
  async function checkHealth() {
    try {
      const response = await fetch('/api/health');
      const data = await response.json();
      setServerStatus(data.status);
    }
    catch (error) {
      setServerStatus(status.ERROR);
      console.error('Error checking server status:', error);
    }
  }

  useEffect(() => {
    checkHealth();   // runs once when the page loads
  }, []);

  return (
    <>
      <section>
        <h1>Deep Finds</h1>
        <p>Server Status: {serverStatus}</p>
      </section>
    </>
  )
}

export default App
