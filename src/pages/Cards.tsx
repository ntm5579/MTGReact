import Nav from "../Components/Nav"
import ImgHover from "../Components/ImgHover"
import Hover from "../Models/Hover"
import "../Components/Cards.css"
import { useState } from "react"

const cardHovers: Hover[] = [
  new Hover("Name", "The name of the card.", { x: 28, y: 35 }, 25, 195), 
  new Hover("Mana Cost", "The amount of mana required to play the card.", { x: 290, y: 10 }, 25, 70),
  new Hover("Card Type", "The category of the card. Scroll Down to learn more about each card type.", { x: 28, y: 258 }, 25, 75), 
  new Hover("Secondary Type", "An additional category for the card. Sometime this is used by other cards to apply additional effects.", { x: 118, y: 234 }, 23, 63), 
  new Hover("Text Box", "The description and rules text of the card. Includes keywords (such as flying or trample), effects upon creature entering the battlefield, and any abilities that the creature can activate.", { x: 29, y: 240 }, 170, 325, undefined, "below"),
  new Hover("Power/Toughness", "Power represents the damage the creature deals when attacking, while toughness represents the damage required to destroy it.", { x: 310, y:211 }, 30, 45, undefined, "below")
];

function Cards() {
  const [showTooltips, setShowTooltips] = useState(true);
  return (
    <>
      <Nav/>
      <div>
        <h1>Cards</h1>
          <h2>How to Read a Card</h2>
            <p>Hover over the encircled areas to read more about each part of a card.</p>
            <button onClick={() => {setShowTooltips(!showTooltips);}}>
              {showTooltips ? "Hide" : "Show"} the Tooltips
            </button>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
              }}>
              <ImgHover 
                src="src/assets/CreatureCard.png"
                hovers={showTooltips ? cardHovers : []}
                width={"42vh"}
                height={"60vh"}
              />
            </div>
          <br></br>
          
          <h2>Card Types</h2>
            <div 
              style= {{display: "grid"}}
            >
              <h3 className="card-type">Lands</h3>
                <h4 className="card-subtype">Basic</h4>
                <h4 className="card-subtype">Dual</h4>
                  <h5>Shock</h5>
                  <h5>Heal</h5>
                  <h5>Scry</h5>
                  <h5>Tap Lands</h5>
                  <h5>Mountain Forest</h5>
                <h4 className="card-subtype">Triple</h4>
              <h3 className="card-type">Creatures</h3>
              <h3 className="card-type">Enchantments</h3>
                <h4 className="card-subtype">Auras</h4>
                <h4 className="card-subtype">Rooms</h4>
                <h4 className="card-subtype">Sagas</h4>
              <h3 className="card-type">Sorceries</h3>
              <h3 className="card-type">Artifacts</h3>
              <h3 className="card-type">Planeswalkers</h3>
              <h3 className="card-type">Battles</h3>
              <h3 className="card-type">Tokens</h3>
            </div>
          <h2>Popular Card Effects</h2>
          <p>Sometimes cards list one word, which is the name of the effect. These effects are standard across different cards, and allow the cards to reduce the amount of text.</p>
          <ul>
            <li>Flying</li>
            <li>Trample</li>
            <li>Vigilance</li>
            <li>Deathtouch</li>
            <li>Reach</li>
          </ul>
      </div>
    </>
  )
}

export default Cards