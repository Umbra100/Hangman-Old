import './App.css';
import Hangman, { HangmanStand } from './ui/Hangman';

export function App() {
  return (
    <>
      <h1>Parcel React App</h1>
      <p>Edit <code>src/App.tsx</code> to get started!</p>
      <svg>
         <Hangman stage = {6}></Hangman>
         <HangmanStand></HangmanStand>
      </svg>
    </>
  );
}
