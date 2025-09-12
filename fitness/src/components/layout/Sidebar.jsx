import MenuItems from './MenuItems'

function Sidebar() {
  return (
    <aside className="h-full w-64 shrink-0 border-r bg-white p-4">
      <div className="mb-4 text-xs font-medium uppercase text-zinc-500">Menu</div>
      <MenuItems />
    </aside>
  )
}

export default Sidebar

