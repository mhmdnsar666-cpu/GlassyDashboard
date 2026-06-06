import { useState } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Analytics from './components/Analytics';
import Settings from './components/Settings';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* تمرير دالة تغيير الصفحة للمكون */}
      <Header onNavigate={setCurrentPage} />

      <main className="p-6">
        {/* عرض المكون بناءً على الصفحة المختارة */}
        {currentPage === 'dashboard' && <Dashboard />}
        {currentPage === 'analytics' && <Analytics />}
        {currentPage === 'settings' && <Settings />}
      </main>
    </div>
  );
}

export default App;