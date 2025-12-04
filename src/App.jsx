import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Screen1_Load from './components/Screen1_Load'
import Screen2_SummaryList from './components/Screen2_summaryList'
import Screen3_Feed from './components/Screen3_Feed'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Screen1_Load />} />
        <Route path="/summaries" element={<Screen2_SummaryList />} />
        <Route path="/feed" element={<Screen3_Feed />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
