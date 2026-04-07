import { useState } from 'react'
import './App.css'

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDoctorId, setSelectedDoctorId] = useState(null)

  const doctors = [
    { id: 1, name: 'Dr. Sarah Johnson', specialty: 'Cardiologist', experience: '12 years' },
    { id: 2, name: 'Dr. Michael Chen', specialty: 'Neurologist', experience: '8 years' },
    { id: 3, name: 'Dr. Emily Rodriguez', specialty: 'Dermatologist', experience: '10 years' },
    { id: 4, name: 'Dr. James Wilson', specialty: 'Orthopedist', experience: '15 years' },
    { id: 5, name: 'Dr. Lisa Kumar', specialty: 'Pediatrician', experience: '9 years' },
    { id: 6, name: 'Dr. David Brown', specialty: 'Psychiatrist', experience: '11 years' },
  ]

  const filteredDoctors = doctors.filter(doctor =>
    doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const selectedDoctor = doctors.find(doc => doc.id === selectedDoctorId)

  return (
    <>
      <section id="doctor-section">
        <div className="doctor-container">
          <h1>Find Your Doctor</h1>
          
          <div className="search-bar-container">
            <input
              type="text"
              className="search-bar"
              placeholder="Search by doctor name or specialty..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="doctors-list">
            {filteredDoctors.length > 0 ? (
              filteredDoctors.map(doctor => (
                <button
                  key={doctor.id}
                  className={`doctor-button ${selectedDoctorId === doctor.id ? 'active' : ''}`}
                  onClick={() => setSelectedDoctorId(selectedDoctorId === doctor.id ? null : doctor.id)}
                >
                  {doctor.name}
                </button>
              ))
            ) : (
              <p className="no-results">No doctors found</p>
            )}
          </div>

          {selectedDoctor && (
            <div className="doctor-details">
              <h2>{selectedDoctor.name}</h2>
              <div className="detail-row">
                <span className="label">Specialty:</span>
                <span className="value">{selectedDoctor.specialty}</span>
              </div>
              <div className="detail-row">
                <span className="label">Experience:</span>
                <span className="value">{selectedDoctor.experience}</span>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  )
}

export default App
