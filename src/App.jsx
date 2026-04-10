import songs from "./components/SongList"
import MusicList from "./components/MusicList"

function App() {

  const handlePlay = (title) => {
    console.log(`Now playing: ${title}`)
  }

  return (
    <>
      <h1>Best Songs</h1>
      <MusicList songs={songs} playFunction={handlePlay}/>
      
    </>
  )
}

export default App


//3:05
