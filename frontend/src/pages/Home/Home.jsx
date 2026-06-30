import Navbar from "../../components/layout/Navbar";

function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <section className="flex flex-col items-center justify-center text-center mt-28">
        <h1 className="text-6xl font-bold">
          Practice Smarter.
        </h1>

        <h2 className="text-6xl font-bold text-blue-400 mt-3">
          Get Hired Faster.
        </h2>

        <p className="mt-8 text-xl text-gray-400 max-w-2xl">
          AI-powered interview preparation platform with mock interviews,
          resume analysis, coding challenges, and personalized feedback.
        </p>

        <button className="mt-10 bg-blue-600 px-8 py-4 rounded-xl text-xl hover:bg-blue-700">
          Start Free Interview
        </button>

        <p className="mt-20 text-gray-500">
          Built by <span className="text-blue-400">Sindhu Lyagala</span>
        </p>
      </section>
    </div>
  );
}

export default Home;