export default function Home() {
  return (
    <div className="min-h-screen bg-green-50 p-8">
      <h1 className="text-4xl font-bold mb-4">Rural Elder Care Connect</h1>
      <p className="mb-6">Matching families and caregivers where help is scarce.</p>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-2xl mb-4">I Need Care</h2>
          <form className="space-y-3">
            <input className="w-full p-2 border" placeholder="Zip code" />
            <input className="w-full p-2 border" placeholder="Hours per week" />
            <textarea className="w-full p-2 border" placeholder="Tasks needed" />
            <button className="bg-green-600 text-white px-4 py-2">Find Caregivers</button>
          </form>
        </div>
        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-2xl mb-4">I Can Help</h2>
          <form className="space-y-3">
            <input className="w-full p-2 border" placeholder="Your zip" />
            <input className="w-full p-2 border" placeholder="Rate per hour" />
            <textarea className="w-full p-2 border" placeholder="Experience" />
            <button className="bg-blue-600 text-white px-4 py-2">Create Profile</button>
          </form>
        </div>
      </div>
    </div>
  );
}
