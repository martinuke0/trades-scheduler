export default function Home() {
  const jobs = [
    { time: '9:00', client: 'Smith', service: 'AC Repair', status: 'Confirmed' },
    { time: '1:00', client: 'Jones', service: 'Plumbing', status: 'On the way' },
  ];
  return (
    <main className="p-6 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold">Today's Jobs</h1>
      <div className="mt-6 space-y-3">
        {jobs.map((j, i) => (
          <div key={i} className="border p-4 rounded flex justify-between">
            <div>
              <strong>{j.time}</strong> — {j.client}
              <div className="text-sm text-slate-600">{j.service}</div>
            </div>
            <span className="text-sm bg-green-100 px-2 py-1 rounded">{j.status}</span>
          </div>
        ))}
      </div>
    </main>
  );
}