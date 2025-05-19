import * as styles from '../../styling/Gameplay.module.css'
import Word from "../generic/Word";

/**
 * The live word display for the gameplay
 * @param {Object} props
 * @param {String} props.children
 * @param {String} props.id The is assigned to the div container of the word display
 * @param {String[]} [props.lettersGuessed] The letters that were already guessed by the user
 * Will account for wrong guesses by referencing the word provided in innerHTML
 * @param {'none' | 'win' | 'loss'} [props.winStatus] The win status to display the word in
 * @returns 
 */
const WordDisplay = ({children: word, id, lettersGuessed = [], winStatus = 'none'}) => {
   var letterClassBreakdown = [];

   for (let index = 0; index < lettersGuessed.length; index++) lettersGuessed[index] = lettersGuessed[index].toUpperCase();

   for (let letter of word){
      if (winStatus == 'none'){
         if (lettersGuessed.indexOf(letter.toUpperCase()) !== -1){
            letterClassBreakdown.push(styles.letterGuessedDisplay);      
         } else {
            letterClassBreakdown.push(styles.letterNotGuessedDisplay);
         }
      } else {
         letterClassBreakdown.push(styles.letterGuessedDisplay);
      }
   }

   return (
      <>
         <div className = {styles.wordDisplay + ' ' + styles[winStatus]} id = {id}>
            <Word classBreakdown = {letterClassBreakdown}>{word}</Word>
         </div>
      </>
   )
}

export default WordDisplay;

