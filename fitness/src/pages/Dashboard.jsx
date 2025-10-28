function Stat({ title, value }) {
  return (
    <div className="rounded-lg border bg-white p-4">
      <div className="text-sm text-gray-500">{title}</div>
      <div className="mt-1 text-2xl font-semibold">{value}</div>
    </div>
  )
}

function Dashboard() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat title="Workouts this week" value="5" />
        <Stat title="Calories burned" value="2,340" />
        <Stat title="Total minutes" value="275" />
        <Stat title="Bodyweight" value="72.4 kg" />
      </div>
      <div className="rounded-lg border bg-white p-6 text-zinc-600">
        Charts and summaries will appear here.
      </div>
    </div>
  )
}

export default Dashboard

