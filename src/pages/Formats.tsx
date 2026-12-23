import Nav from "../Components/Nav"
import Format from "../Models/Format"
import { useState } from "react"
import FormatCard from "../Components/FormatCard"

const formats = [
  new Format("Standard", "A format that uses the most recent sets of cards, which are rotated out over time.", 2, 60, "1v1", 20, false),
  new Format("Commander", "Players can only use cards from their chosen commander, which is a legendary creature card. The commander starts on the sideboard, so build your deck around it.", 5, 100, "free-for-all", 40, true),
  new Format("Two Headed Giant", "A format that uses a special team-based rule. Players are divided into teams of two and share a life total.", 4, [60, 100], "2v2", 30, false),
  new Format("Arch Enemies", "A format that uses a special team-based rule. Players are divided into teams of three and share a life total.", 6, [60, 100], "1v3", 20, false),
]
//pioneer, modern, legacy, pauper, brawl

function deckSizeSort(a: Format, b: Format) {
  const aDeckSize = Array.isArray(a.deckSize) ? Math.max(...a.deckSize) : a.deckSize;
  const bDeckSize = Array.isArray(b.deckSize) ? Math.max(...b.deckSize) : b.deckSize;
  if (aDeckSize === bDeckSize) {
    const aMinDeckSize = Array.isArray(a.deckSize) ? Math.min(...a.deckSize) : a.deckSize;
    const bMinDeckSize = Array.isArray(b.deckSize) ? Math.min(...b.deckSize) : b.deckSize;
    return aMinDeckSize - bMinDeckSize;
  }
  return aDeckSize - bDeckSize;
}

function Formats() {
  const [sortBy, setSortBy] = useState("Number of Players");
  return (
    <>
      <Nav />
      <div>
        <h1>Formats</h1>
        <p>Sort by:</p>

        <div style={{ justifyContent: "space-evenly", display: "flex", marginBottom: "10px" }}>
          <button
            onClick={() => { setSortBy("Number of Players"); }}
            className={sortBy === "Number of Players" ? "active-filter-button" : ""}
          >Max Number of Players</button>
          <button
            onClick={() => { setSortBy("Deck Size"); }}
            className={sortBy === "Deck Size" ? "active-filter-button" : ""}
          >Max Deck Size</button>
          <button
            onClick={() => { setSortBy("Starting Life"); }}
            className={sortBy === "Starting Life" ? "active-filter-button" : ""}
          >Starting Life</button>
        </div>

        <div className="format-grid">
          {formats.sort((a, b) => {
            switch (sortBy) {
              case "Number of Players":
                return a.numberOfPlayers - b.numberOfPlayers;
              case "Deck Size":
                return deckSizeSort(a, b);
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