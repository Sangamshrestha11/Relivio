import { useState } from 'react'
import { readStorage, writeStorage } from '../utils/storage'
import { DataContext } from './dataContext'
import { sampleData } from './sampleData'

// Holds every record in the app and lets any page create, update or delete them.
// DEMO ONLY: changes are saved in this browser. Later, each function will call FastAPI.
export default function DataProvider({ children }) {
  // Start with the sample data, then replace any list the user has changed.
  const [changes, setChanges] = useState(() => readStorage(localStorage, 'records', {}))
  const data = { ...sampleData, ...changes }

  function saveList(name, list) {
    const next = { ...changes, [name]: list }
    setChanges(next)
    writeStorage(localStorage, 'records', next)
  }

  // CREATE: put the new record at the top of the list.
  function addRecord(name, prefix, values) {
    const record = { ...values, id: nextId(data[name], prefix) }
    saveList(name, [record, ...data[name]])
    return record
  }

  // UPDATE: replace only the record with the same id.
  function updateRecord(name, id, values) {
    saveList(
      name,
      data[name].map((row) => (row.id === id ? { ...row, ...values } : row)),
    )
  }

  // DELETE: keep every record except this one.
  function deleteRecord(name, id) {
    saveList(
      name,
      data[name].filter((row) => row.id !== id),
    )
  }

  return (
    <DataContext.Provider value={{ data, addRecord, updateRecord, deleteRecord }}>
      {children}
    </DataContext.Provider>
  )
}

// DS-101, DS-102 ... finds the highest number and adds 1.
function nextId(rows, prefix) {
  const numbers = rows.map((row) => Number(row.id.split('-')[1]))
  return `${prefix}-${Math.max(100, ...numbers) + 1}`
}