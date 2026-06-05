import { createContext, useContext, useState } from 'react'

const DataContext = createContext()

export function DataProvider({ children }) {
  const [data, setData] = useState(null)
  const [headers, setHeaders] = useState([])
  const [fileName, setFileName] = useState('')

  const uploadData = (parsedData, fileHeaders, name) => {
    setData(parsedData)
    setHeaders(fileHeaders)
    setFileName(name)
  }

  const clearData = () => {
    setData(null)
    setHeaders([])
    setFileName('')
  }

  return (
    <DataContext.Provider
      value={{ data, headers, fileName, uploadData, clearData }}
    >
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}
