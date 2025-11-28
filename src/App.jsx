import { useState } from 'react'
import Header from './components/Header'
import UserList from './components/UserList'
import TweetList from './components/TweetList'
import CreateTweetForm from './components/CreateTweetForm'
import './App.css'

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedUserName, setSelectedUserName] = useState(null);
  const [usersLoaded, setUsersLoaded] = useState(false);

  const handleUserSelect = (userName) => {
    setSelectedUserName(userName);
    setCurrentView('home'); // Asegurar que estamos en la vista home
  };

  const handleViewChange = (view) => {
    setCurrentView(view);
    if (view === 'create') {
      setSelectedUserName(null); // Limpiar selección de usuario
    }
  };

  return (
    <div className="app">
      <Header currentView={currentView} setCurrentView={handleViewChange} />
      
      <div className="app-content">
        <UserList 
          onUserSelect={handleUserSelect} 
          selectedUserName={selectedUserName}
          onLoadComplete={() => setUsersLoaded(true)}
        />
        
        <main className="main-panel">
          {currentView === 'home' ? (
            <TweetList 
              selectedUserName={selectedUserName} 
              usersLoaded={usersLoaded}
            />
          ) : (
            <CreateTweetForm />
          )}
        </main>
      </div>
    </div>
  )
}

export default App
