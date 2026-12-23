import './App.css'

import Nav from './Components/Nav.tsx'

function App() {

  return (
    <>
      <Nav />
      <div>
        <h1>Learn how to play Magic: The Gathering</h1>
        <h2>To Do</h2>

        <h3>All Pages</h3>
        <ul>
          <li>Improve Styling</li>
          <li>Fix use of px to percents to avoid layout issues</li>
          <li>New Link Style</li>
        </ul>
        
        <h3>Nav</h3>
        <ul>
          <li>fix trapezoid</li>
          <li>update to ways to play</li>
        </ul>
        
        <h3>Home Page</h3>
        <ul>
          <li>Add a landing page</li>
        </ul>


        <h3>Formats Page</h3>
        <ul>
          <li>Make a standard component for formats and pass vars into each one. Number of players, deck size, and other rules can vary between formats.</li>
          <li>Add sort by # of players or deck size</li>
        </ul>
        
        <h3>Game Rules Page</h3>
        <ul>
          <li>Fix tooltip arrow for right side tooltip on </li>
          <li>Make the 5 sections clickable and then make the subphases the hoverables </li>
          <li>Consolidate info at bottom of page into tooltips and remove stuff at bottom</li>
        </ul>

        <h3>Cards Page</h3>
        <ul>
          <li>Fix Hover</li>
          <li>Card Types Grid</li>
          <li>Flesh out common card effects</li>
          <li>Change out the card used</li>
          <li>Get example of each card type</li>
        </ul>

        <h3>Ways to Play Page</h3>
        <ul>
          <li>Get links to other pages</li>
          <li>Add a part about commander brackets</li>
        </ul>

        <h2>Completed</h2>
        <ul>
          <li>Card Diagram with hover descriptions</li>
          <li>Game Rules with hover descriptions</li>
        </ul>
      </div>
    </>
  )
}

export default App
