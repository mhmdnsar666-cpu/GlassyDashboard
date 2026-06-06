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
  <button 
    onClick={() => onNavigate('dashboard')} 
    className="text-white/80 hover:text-white transition"
  >
    Dashboard
  </button>
  <button 
    onClick={() => onNavigate('analytics')} 
    className="text-white/80 hover:text-white transition"
  >
    Analytics
  </button>
  <button 
    onClick={() => onNavigate('settings')} 
    className="text-white/80 hover:text-white transition"
  >
    Settings
  </button>
</nav>
      </div>
    </motion.header>
  )
}

export default Header
