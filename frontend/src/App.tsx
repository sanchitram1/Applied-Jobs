import { useState } from 'react'
import './App.css'
import { useApplications } from './hooks/useApplications'
import type { Application } from './types'
import TallyMarks from './components/TallyMarks'
import AddApplicationModal from './components/AddApplicationModal'

function App() {
  const { users, addApplication, getUserApplications } = useApplications();
  const [showModal, setShowModal] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<string>('');

  const handleAddApplication = (userId: string) => {
    setSelectedUserId(userId);
    setShowModal(true);
  };

  const handleSubmitApplication = (application: Omit<Application, 'id'>) => {
    addApplication(application);
    setShowModal(false);
  };

  // Calculate days until December 11, 2025
  const targetDate = new Date('2025-12-11');
  const today = new Date();
  const timeDiff = targetDate.getTime() - today.getTime();
  const daysLeft = Math.max(0, Math.ceil(timeDiff / (1000 * 3600 * 24)));

  return (
    <div className="app">
      <div className="dashboard">
        <h1 className="title">JOBS APPLIED</h1>
        
        <div className="user-columns">
          {users.map(user => {
            const userApplications = getUserApplications(user.id);
            return (
              <div key={user.id} className="user-column">
                <div className="user-header">
                  <h2 className="user-name">{user.name}</h2>
                  <button 
                    className="add-button"
                    onClick={() => handleAddApplication(user.id)}
                  >
                    +
                  </button>
                </div>
                <div className="tally-container">
                  <TallyMarks count={userApplications.length} applications={userApplications} />
                </div>
              </div>
            );
          })}
        </div>
        
        <div className="countdown">
          {daysLeft} DAYS UNTIL 11 DEC 2025
        </div>
      </div>

      {showModal && (
        <AddApplicationModal
          userId={selectedUserId}
          onSubmit={handleSubmitApplication}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  )
}

export default App
