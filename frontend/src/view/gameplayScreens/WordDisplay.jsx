import * as styles from '../../styling/Gameplay.module.css'
import Word from "../generic/Word";

const WordDisplay = ({children: word, id, letterGuessed = ['s']}) => {
   var letterClassBreakdown = [];

   for (let index = 0; index < letterGuessed.length; index++) letterGuessed[index] = letterGuessed[index].toUpperCase();

   for (let letter of word){
      if (letterGuessed.indexOf(letter.toUpperCase()) !== -1){
         letterClassBreakdown.push(styles.letterGuessedDisplay);
      } else {
         letterClassBreakdown.push(styles.letterNotGuessedDisplay);
      }
   }
   console.log(letterClassBreakdown);

   return (
      <>
         <div className = {styles.wordDisplay} id = {id}>
            <Word classBreakdown = {letterClassBreakdown}>{word}</Word>
         </div>
      </>
   )
}

export default WordDisplay;
