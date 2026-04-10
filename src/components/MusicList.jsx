import Song from "./Song"

const MusicList = ({songs, playFunction}) => {
  return (
    <>
        {songs.map((song) => (
            <Song key={song.id} song={song} playFunction={() => playFunction(song.title)}/>
        ))}
    </>
  )
}

export default MusicList