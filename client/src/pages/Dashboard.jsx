function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-4xl font-bold mb-8">
        Mini CRM Dashboard
      </h1>

      <div className="grid grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold">
            Total Leads
          </h2>

          <p className="text-3xl mt-4 font-bold">
            12
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold">
            Converted
          </h2>

          <p className="text-3xl mt-4 font-bold text-green-600">
            5
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold">
            New Leads
          </h2>

          <p className="text-3xl mt-4 font-bold text-blue-600">
            7
          </p>
        </div>

      </div>

    </div>
  )
}

export default Dashboard