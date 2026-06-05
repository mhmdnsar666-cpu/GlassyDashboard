import { DataProvider } from './context/DataContext'
import Header from './components/Header'
import FileUpload from './components/FileUpload'
import Dashboard from './components/Dashboard'

function App() {
  return (
    <DataProvider>
      <div className="min-h-screen">
        <Header />
        <main className="container mx-auto px-4 py-8 space-y-8">
          <FileUpload />
          <Dashboard />
        </main>
      </div>
    </DataProvider>
  )
}

export default App
