import Format from "../Models/Format";
import "../Components/FormatCard.css";

function FormatCard({ format }: { format: Format }) {
  return (
    <div className="format-card">
      <h2>{format.title}</h2>
      <div className="format-info">
        <div className="format-info-left">
            <p>Number of Players: {format.numberOfPlayers}</p>
            <p>Deck Size: {Array.isArray(format.deckSize) ? format.deckSize.join("-") : format.deckSize}</p>
        </div>
        <div className="format-info-right">
            <p>Teams: {format.teams}</p>
            <p>Starting Life: {format.startingLife}</p>
        </div>
      </div>
      <p>Description: </p>
      <p>{format.description}</p>
      <a href="#">More Info</a>
    </div>
  )
}
export default FormatCard;