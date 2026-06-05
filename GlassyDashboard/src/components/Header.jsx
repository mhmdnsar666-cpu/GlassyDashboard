import { motion } from 'framer-motion'
import { BarChart3 } from 'lucide-react'

function Header() {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="glass-panel sticky top-0 z-50 px-6 py-4 mb-8"
    >
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <BarChart3 className="w-8 h-8 text-white" />
          <h1 className="text-2xl font-bold text-white">GlassyDashboard</h1>
        </div>
        <nav className="flex items-center gap-6">
          <a href="#" className="text-white/80 hover:text-white transition-colors">
            Dashboard
          </a>
          <a href="#" className="text-white/80 hover:text-white transition-colors">
            Analytics
          </a>
          <a href="#" className="text-white/80 hover:text-white transition-colors">
            Settings
          </a>
        </nav>
      </div>
    </motion.header>
  )
}

export default Header
