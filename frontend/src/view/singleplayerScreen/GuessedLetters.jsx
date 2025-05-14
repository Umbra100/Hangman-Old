import * as styles from '../../styling/screens/SingleplayerScreen.module.css'

const GuessedLetters = ({ letters, id }) => {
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
