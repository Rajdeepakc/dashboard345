function Topbar() {
  // Simplified topbar: no search or action icons per design request
  return (
    <header className="px-4 py-3 sm:px-6">
      <div className="flex items-center">
        {/* intentionally empty - page contains breadcrumb and title */}
      </div>
    </header>
  )
}

export default Topbar;
