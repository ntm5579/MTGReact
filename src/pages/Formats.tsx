import Nav from "../Components/Nav"
import Format from "../Models/Format"
import { useState } from "react"
import FormatCard from "../Components/FormatCard"

const formats = [
  new Format("Standard", "A format that uses the most recent sets of cards. Players can only use cards from the most recent sets, which are rotated out over time.", 2, 60, "1v1", 20),
  new Format("Commander", "A format that uses a special deck construction rule. Players can only use cards from their chosen commander, which is a legendary creature card.", 5, 100, "free-for-all", 40, "Players start with 7 cards in hand and can mulligan once.", "Players can only have one copy of each card in their deck."),
  new Format("Two Headed Giant", "A format that uses a special team-based rule. Players are divided into teams of two and share a life total.", 4, [60, 100], "2v2", 30, "Players start with 7 cards in hand and can mulligan once.", "Players can only have one copy of each card in their deck."),
  new Format("Arch Enemies", "A format that uses a special team-based rule. Players are divided into teams of three and share a life total.", 6, [60, 100], "1v3", 20, "Players start with 7 cards in hand and can mulligan once.", "Players can only have one copy of each card in their deck."),
]
//pioneer, modern, legacy, pauper, brawl

function Formats() {
  const [sortBy, setSortBy] = useState("Number of Players");
  return (
    <>
      <Nav/>
      <div>
        <h1>Formats</h1>
        <p>Sort by:</p>

        <div style={{ justifyContent: "space-evenly", display: "flex", marginBottom: "10px" }}>
          <button onClick={() => {
            setSortBy("Number of Players");
          }}>Max Number of Players</button>
          <button onClick={() => {
            setSortBy("Deck Size");
          }}>Deck Size</button>
          <button onClick={() => {
            setSortBy("Starting Life");
          }}>Starting Life</button>
        </div>

        <div className="format-grid">
          {formats.sort((a, b) => {
            switch(sortBy) {
              case "Number of Players":
                return a.numberOfPlayers - b.numberOfPlayers;
              case "Deck Size":
                return (Array.isArray(a.deckSize) ? Math.max(...a.deckSize) : a.deckSize) - (Array.isArray(b.deckSize) ? Math.max(...b.deckSize) : b.deckSize);
              case "Starting Life":
                return (a.startingLife || 0) - (b.startingLife || 0);
              default:
                return 0;
            }
          }).map((format, index) => (
            <FormatCard format={format} key={index} />
          ))}
        </div>
      </div>
    </>
  )
}

export default Formats