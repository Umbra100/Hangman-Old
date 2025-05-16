import * as styles from '../../styling/Gameplay.module.css'

/**
 * Creates the display component for incorrectly guessed letters
 * @param {Object} props
 * @param {String[]} props.letters What letters to show were guessed
 * @param {String} [props.id] The id assigned to the div container
 * @returns {JSX.Component}
 */
const GuessedLetters = ({ letters, id = ''}) => {
   var lettersHTML = [];
   for (let index = 0; index < letters.length; index++){
      lettersHTML.push(
         <span key = {index} className = {styles.guessedLetter}>
            {letters[index].toUpperCase()}
         </span>
      )
   }

   return (
      <div id = {id}>
         {...lettersHTML}
      </div>
   )
}

export default GuessedLetters;

