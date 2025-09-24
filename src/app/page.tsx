export default function Home() {
  return (
    <section className="relative">

      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-purple-800 via-pink-700 to-blue-600">
        <img
          src="kill.jpg"
          alt="Chill Music Hero"
          className="w-normal h-96 object-cover brightness-100"
        />
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-6">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 drop-shadow-2xl text-white border-4 border-pink-400 p-4 rounded-lg animate-pulse">
            Chill Vibes Hub
          </h1>
          <p className="text-xl md:text-2xl mb-6 drop-shadow-md">
            Relax, listen, and enjoy curated music vibes.
          </p>
          <div className="space-y-2">
            <p className="font-semibold text-lg">📞 03472655194</p>
            <p className="font-semibold text-lg">✉️ aq2655194@gmail.com</p>
          </div>
          <button className="mt-6 bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 text-white font-bold px-6 py-3 rounded-lg shadow-lg hover:shadow-2xl transition duration-500 animate-pulse">
            Explore Playlists
          </button>
        </div>
      </div>

      {/* Playlist Cards */}
      <div className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="text-4xl font-extrabold mb-10 text-white border-b-4 border-purple-400 inline-block p-2">
          Featured Playlists
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Morning Chill", desc: "Start your day with relaxing tunes.", color: "from-pink-400 via-purple-500 to-blue-500" },
            { title: "Night Vibes", desc: "Smooth beats for calm evenings.", color: "from-purple-400 via-pink-500 to-yellow-400" },
            { title: "Workout Boost", desc: "Energetic tunes to pump you up.", color: "from-yellow-400 via-red-500 to-purple-500" },
          ].map((item, i) => (
            <div
              key={i}
              className={`p-6 rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 border-2 border-white bg-gradient-to-r ${item.color}`}
            >
              <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Section */}
      <div id="contact" className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="text-4xl font-extrabold mb-6 text-white border-b-4 border-pink-400 inline-block p-2">
          Contact Me
        </h2>
        <p className="text-gray-200 mb-6">
          Reach out for collaborations, playlists, or inquiries.
        </p>
        <button className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 text-white font-bold px-6 py-3 rounded-lg shadow-lg hover:shadow-2xl transition duration-500">
          Get In Touch
        </button>
      </div>
    </section>
  );
}
