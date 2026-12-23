import Nav from "../Components/Nav"
import ImgHover from "../Components/ImgHover"
import Hover from "../Models/Hover"

const deckHovers: Hover[] = [
    new Hover(undefined, "Prep Phase: The first phase of a turn. Used to reset from previous turns and prepare for the remainder of your turn.", { x: 0, y: 0 }, 150, 60, "gray", "right"),
    new Hover(undefined, "Main Phase 1: Your first of two opportunities this turn to play creatures, enchantments, and sorceries. You can play as many cards as you would like, as long as you can pay the mana cost. You may also play a land card during your main phase, but you can only play one per turn (card abilities not withstanding)", { x: 0, y: 0 }, 60, 60, undefined, "right"),
    new Hover(undefined, "Combat Phase: The phase where you can attack your opponent with your creatures. Your opponent will have the opportunity to block your attacking creatures with their own.", { x: 0, y: 0 }, 240, 60, "red", "right"),
    new Hover(undefined, "Main Phase 2: Your second of two opportunities this turn to play creatures, enchantments, and sorceries. Refer to main phase 1 for restrictions on what you can play.", { x: 0, y: 0 }, 60, 60, undefined, "right"),
    new Hover(undefined, "End Phase: The final phase of a turn. If you have more than 7 cards in your hand, you must put cards of your choosing into the graveyard until you are down to 7 cards.", { x: 0, y: 0 }, 60, 60, "gray", "right")
]

function GameRules() {
  return (
    <>
        <Nav/>
        <div>
            <h1>Game Rules</h1>
            <p>This is a brief overview of the rules. For the complete and up to date set of rules, visit <a className="inline-link" target="_blank" href="https://magic.wizards.com/en/rules">Official MTG Rules</a>.</p>
            <h2>Starting the Game</h2>
                <p>Shuffle your deck and draw 7 cards. Mulligan if you're not satisfied with your hand. A mulligan allows you to dis</p>
            <h2>Turns</h2>
                <p>Turns consist of 5 phases, some containing subphases.</p>
                <div>
                    <ImgHover 
                        src="src/assets/CockatriceTurns.png" 
                        hovers={deckHovers}
                        height= "70vh"
                        tooltipLocation={"right"}
                    />
                </div>
        </div>
    </>
  )
}

export default GameRules