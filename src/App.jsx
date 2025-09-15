import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import SideBar from './components/SideBar'
import Header from './components/Header'
import MainContent from './components/MainContent'
import Footer from './components/Footer'

function App() {
  const [activeItem, setActiveItem] = useState('dashboard');
  return (
    <div className="flex h-screen bg-gray-50">
      <SideBar activeItem={activeItem} setActiveItem={setActiveItem} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto">
          {activeItem === 'dashboard' && <MainContent />}
          {activeItem !== 'dashboard' && (
            <div className="p-6">
              <h1 className="text-2xl font-bold text-gray-900 mb-4">
                {activeItem.charAt(0).toUpperCase() + activeItem.slice(1).replace('-', ' ')}
              </h1>
              <p className="text-gray-600">This section is under construction.</p>
            </div>
          )}
          <Footer />
        </main>
      </div>
    </div>
  )
}

export default App;
