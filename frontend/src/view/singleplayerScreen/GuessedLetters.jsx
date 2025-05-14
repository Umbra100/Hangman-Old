import * as styles from '../../styling/screens/SingleplayerScreen.module.css'

const GuessedLetters = ({ letters }) => {
   var lettersHTML = [];
   for (let index = 0; index < letters.length; index++){
      lettersHTML.push(
         <span key = {index} className = {styles.guessedLetter}>
            {letters[index].toUpperCase()}
         </span>
      )
   }

   return (
      <div>
         {...lettersHTML}
      </div>
   )
}

export default GuessedLetters;
