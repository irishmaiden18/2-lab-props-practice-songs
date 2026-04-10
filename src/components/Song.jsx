
const Song = ({song, playFunction}) => {
  return (
    <>
        <h2>{song.title}</h2>
        <h3>{song.artist}</h3>
        {song.favorite && <p>FAVORITE SONG!</p>}
        <button onClick={playFunction}>Play</button>
        <p>Appears on the following playlists:</p>
        <ul>
            {/* map has a secondary parameter index, that can be used or ignored. here we are using it to create an index */}
            {song.appearsOn.map((playlist, index) => (
                <li key={index}>{playlist}</li>
            ))}
        </ul>
    </>
  )
}

export default Song
