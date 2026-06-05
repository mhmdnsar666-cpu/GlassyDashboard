import { useState } from 'react'
import { motion } from 'framer-motion'
import { Upload, FileText, X } from 'lucide-react'
import Papa from 'papaparse'
import { useData } from '../context/DataContext'

function FileUpload() {
  const { data, fileName, uploadData, clearData } = useData()
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState('')

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    
    const file = e.dataTransfer.files[0]
    if (file && file.type === 'text/csv' || file.name.endsWith('.csv')) {
      processFile(file)
    } else {
      setError('Please upload a CSV file')
    }
  }

  const handleFileSelect = (e) => {
    const file = e.target.files[0]
    if (file) {
      processFile(file)
    }
  }

  const processFile = (file) => {
    setError('')
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const headers = results.meta.fields
        const parsedData = results.data
        uploadData(parsedData, headers, file.name)
      },
      error: (error) => {
        setError('Error parsing CSV file: ' + error.message)
      }
    })
  }

  if (data) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-6 mb-8"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FileText className="w-8 h-8 text-green-400" />
            <div>
              <p className="text-white font-semibold">{fileName}</p>
              <p className="text-white/60 text-sm">{data.length} rows loaded</p>
            </div>
          </div>
          <button
            onClick={clearData}
            className="flex items-center gap-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-lg transition-colors border border-red-500/30"
          >
            <X className="w-4 h-4" />
            Clear
          </button>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel p-8 mb-8"
    >
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-xl p-12 text-center transition-all ${
          isDragging
            ? 'border-white/60 bg-white/5'
            : 'border-white/20 hover:border-white/40 hover:bg-white/5'
        }`}
      >
        <Upload className="w-16 h-16 mx-auto mb-4 text-white/60" />
        <h3 className="text-xl font-semibold text-white mb-2">
          Upload your CSV file
        </h3>
        <p className="text-white/60 mb-4">
          Drag and drop your file here, or click to browse
        </p>
        <input
          type="file"
          accept=".csv"
          onChange={handleFileSelect}
          className="hidden"
          id="fileInput"
        />
        <label
          htmlFor="fileInput"
          className="inline-block px-6 py-3 bg-white/20 hover:bg-white/30 text-white rounded-lg cursor-pointer transition-colors border border-white/30"
        >
          Choose File
        </label>
        {error && (
          <p className="mt-4 text-red-400 text-sm">{error}</p>
        )}
      </div>
    </motion.div>
  )
}

export default FileUpload
