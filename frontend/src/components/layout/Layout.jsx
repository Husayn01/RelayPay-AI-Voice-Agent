import Sidebar from './Sidebar'

export default function Layout({ activePage, onNavigate, children }) {
  return (
    <div className="h-screen flex overflow-hidden">
      <Sidebar activePage={activePage} onNavigate={onNavigate} />
      <main className="flex-1 overflow-y-auto bg-off-white pb-20 md:pb-0">
        {children}
      </main>
    </div>
  )
}
