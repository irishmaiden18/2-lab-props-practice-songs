
const Song = ({song, playFunction}) => {
  return (
    <>
        <h2>{song.title}</h2>
        <h3>{song.artist}</h3>
        {song.favorite && <p>FAVORITE SONG!</p>}
        <button onClick={playFunction}>Play</button>
        <p>Appears on the following playlists:</p>
        <ul>
            {song.appearsOn.map((playlist) => (
                <li>{playlist}</li>
            ))}
        </ul>
    </>
  )
}

export default Song
