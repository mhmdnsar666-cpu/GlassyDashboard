import { motion } from 'framer-motion'
import { PieChart, BarChart, LineChart, Table } from 'lucide-react'
import { useData } from '../context/DataContext'
import {
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart as RechartsLineChart,
  Line,
} from 'recharts'

const COLORS = ['#8B5CF6', '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#EC4899']

function Dashboard() {
  const { data, headers } = useData()

  if (!data || data.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="glass-panel p-12 text-center"
      >
        <Table className="w-16 h-16 mx-auto mb-4 text-white/40" />
        <h3 className="text-xl font-semibold text-white/60 mb-2">
          No data loaded
        </h3>
        <p className="text-white/40">
          Upload a CSV file to see your dashboard
        </p>
      </motion.div>
    )
  }

  // Prepare data for charts
  const numericHeaders = headers.filter(header => 
    data.some(row => !isNaN(parseFloat(row[header])))
  )

  const pieData = numericHeaders.slice(0, 6).map((header, index) => ({
    name: header,
    value: data.reduce((sum, row) => sum + (parseFloat(row[header]) || 0), 0),
    color: COLORS[index % COLORS.length]
  }))

  const barData = data.slice(0, 10).map((row, index) => ({
    name: headers[0] ? row[headers[0]] : `Row ${index + 1}`,
    ...numericHeaders.slice(0, 3).reduce((acc, header) => {
      acc[header] = parseFloat(row[header]) || 0
      return acc
    }, {})
  }))

  const lineData = data.slice(0, 20).map((row, index) => ({
    index: index + 1,
    ...numericHeaders.slice(0, 2).reduce((acc, header) => {
      acc[header] = parseFloat(row[header]) || 0
      return acc
    }, {})
  }))

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-panel p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-white/80 font-medium">Total Rows</h4>
            <Table className="w-5 h-5 text-purple-400" />
          </div>
          <p className="text-3xl font-bold text-white">{data.length}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-panel p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-white/80 font-medium">Columns</h4>
            <BarChart className="w-5 h-5 text-blue-400" />
          </div>
          <p className="text-3xl font-bold text-white">{headers.length}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-panel p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-white/80 font-medium">Numeric Fields</h4>
            <LineChart className="w-5 h-5 text-green-400" />
          </div>
          <p className="text-3xl font-bold text-white">{numericHeaders.length}</p>
        </motion.div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-panel p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <PieChart className="w-5 h-5" />
            Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <RechartsPieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </RechartsPieChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-panel p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <BarChart className="w-5 h-5" />
            Comparison
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <RechartsBarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="name" stroke="rgba(255,255,255,0.6)" />
              <YAxis stroke="rgba(255,255,255,0.6)" />
              <Tooltip />
              <Legend />
              {numericHeaders.slice(0, 3).map((header, index) => (
                <Bar
                  key={header}
                  dataKey={header}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </RechartsBarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="glass-panel p-6"
      >
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <LineChart className="w-5 h-5" />
          Trend Analysis
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <RechartsLineChart data={lineData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="index" stroke="rgba(255,255,255,0.6)" />
            <YAxis stroke="rgba(255,255,255,0.6)" />
            <Tooltip />
            <Legend />
            {numericHeaders.slice(0, 2).map((header, index) => (
              <Line
                key={header}
                type="monotone"
                dataKey={header}
                stroke={COLORS[index % COLORS.length]}
                strokeWidth={2}
              />
            ))}
          </RechartsLineChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Data Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="glass-panel p-6"
      >
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
          <Table className="w-5 h-5" />
          Data Preview
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/20">
                {headers.map((header) => (
                  <th
                    key={header}
                    className="text-left px-4 py-3 text-white/80 font-medium"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.slice(0, 10).map((row, index) => (
                <tr
                  key={index}
                  className="border-b border-white/10 hover:bg-white/5 transition-colors"
                >
                  {headers.map((header) => (
                    <td
                      key={header}
                      className="px-4 py-3 text-white/70"
                    >
                      {row[header]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          {data.length > 10 && (
            <p className="text-center text-white/50 mt-4 text-sm">
              Showing 10 of {data.length} rows
            </p>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default Dashboard
