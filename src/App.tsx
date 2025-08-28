import Footer from "./components/Footer"
import MovieContent from "./components/MovieContent"
import Navbar from "./components/Navbar"

function App() {

  return (
    <div className="min-h-screen text-white">
      <Navbar />
      <main>
        <MovieContent />
      </main>

      <Footer />
    </div>
  )
}

export default App
