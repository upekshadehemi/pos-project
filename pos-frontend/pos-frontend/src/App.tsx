import { useEffect, useState } from 'react'
import axios from 'axios'
import SimpleBarChart from './componets/chart';

function App() {
  const [message, setMessage] = useState('')

  useEffect(() => {
    axios.get('/api/test')
      .then(res => setMessage(res.data.message))
      .catch(err => console.error(err))
  }, [])

  return (
 
      <div style={{ padding: '2rem' }}>
      <h1>sales dashboard</h1>
      <p>Backend says: {message || "Loading..."}</p>
      <SimpleBarChart />
       
    </div>
  )
}

export default App
