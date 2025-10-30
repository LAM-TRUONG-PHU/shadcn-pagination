import './App.css'
import ProfileCards2 from './components/ProfileCards2'
import ProfileCards from './components/ProfileCards'


function App() {
  return (
    <div className="min-h-screen bg-background">
      <ProfileCards2 itemsPerPage={3} />
      <ProfileCards itemsPerPage={3} />
    </div>
  )
}

export default App
