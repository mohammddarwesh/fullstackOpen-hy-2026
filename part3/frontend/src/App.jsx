import { useEffect, useState } from 'react'
import { create, getAll } from './services/persons'

function App() {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')

  useEffect(() => {
    getAll().then(setPersons)
  }, [])

  const addPerson = (event) => {
    event.preventDefault()
    if (!newName.trim() || !newNumber.trim()) return

    const exists = persons.find(p =>
      p.name.toLowerCase() === newName.trim().toLowerCase()
    )
    if (exists) {
      alert(`${newName.trim()} is already in the phonebook`)
      return
    }

    create({ name: newName.trim(), number: newNumber.trim() })
      .then(returnedPerson => {
        setPersons(persons.concat(returnedPerson))
        setNewName('')
        setNewNumber('')
      })
  }

  const filtered = persons.filter(p =>
    p.name.toLowerCase().includes(filter.toLowerCase())
  )

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>📱 Phonebook</h1>
          <p className="subtitle">Keep your contacts organized</p>
        </header>

        {/* Add Person Form */}
        <form className="person-form" onSubmit={addPerson}>
          <input
            type="text"
            placeholder="Name"
            value={newName}
            onChange={e => setNewName(e.target.value)}
            className="form-input"
          />
          <input
            type="text"
            placeholder="Number"
            value={newNumber}
            onChange={e => setNewNumber(e.target.value)}
            className="form-input"
          />
          <button type="submit" className="add-btn">Add</button>
        </form>

        {/* Search */}
        <div className="search-section">
          <input
            type="text"
            placeholder="Search contacts..."
            value={filter}
            onChange={e => setFilter(e.target.value)}
            className="search-input"
          />
        </div>

        {/* Contacts List */}
        <ul className="contacts-list">
          {filtered.length === 0 && (
            <li className="empty-state">
              {persons.length === 0
                ? 'No contacts yet. Add one above!'
                : 'No matching contacts found.'}
            </li>
          )}
          {filtered.map(person => (
            <li key={person.id} className="contact-item">
              <span className="contact-name">{person.name}</span>
              <span className="contact-number">{person.number}</span>
            </li>
          ))}
        </ul>

        <footer className="footer">
          {persons.length} contact{persons.length !== 1 ? 's' : ''} in phonebook
        </footer>
      </div>
    </div>
  )
}

export default App