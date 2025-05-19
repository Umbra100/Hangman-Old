import * as styles from '../../styling/Word.module.css'

/**
 * Creates a single letter element for the hangman word display
 * @param {Object} props
 * @param {String} props.children The letter to display under the styling
 * @param {String} [props.className] The class to add to the individual letter
 * @returns {JSX.Element} The letter component with a <span> parent
 */
export const Letter = ({children: letter, className = ''}) => (
   <span className = {styles.letter + ' ' + className}>
      {letter.toUpperCase()}
      {
         (letter !== ' ')
            ? <div className = {styles['letter-underline']}/> //If the letter is not a whitespace, create an underline
            : <div className = {styles['letter-space-offset']}/> //If the letter is a whitespace, create spacing for the whitespace
      }
   </span>
)

/**
 * Creates a word display for the hangman UI. It essentially takes the word, splits it into characters and creates <Letter> components from them.
 * It arranges in a way that is readable and nice to look at. This component also has built in overflow functionality, specified by the
 * properties.maxLineLength parameter. It will make line breaks where necessary.
 * @param {Object} props 
 * @param {String} props.children The word to display
 * @param {String[]} [props.classBreakdown] Array of classes to assign to each subsequent letter
 */
const Word = ({children: word, id, classBreakdown = null}) => {
   //Creates an array of characters and converts them into <Letter> components
   var letters = word.split("");
   for (let index = 0; index < letters.length; index++){

      letters[index] = (
         <Letter key = {index} className = {classBreakdown !== null ? classBreakdown[index] : ''}>
            {letters[index]}
         </Letter>
      );
   }

   return (
      <div className = {styles.word} id = {id}>
         {...letters}
      </div>
   )
}

export default Word

