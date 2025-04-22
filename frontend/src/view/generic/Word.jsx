import { Component } from 'react';
import styles from '../../styling/Word.module.css'

/**
 * Creates a single letter element for the hangman word display
 * @param {object} properties
 * @param {string} properties.children The letter to display under the styling
 * @returns {JSX.Element} The letter component with a <span> parent
 */
export const Letter = ({children: letter}) => (
   <span className = {styles.letter}>
      {letter.toUpperCase()}
      {
         (letter !== ' ')
            ? <div className = {styles['letter-underline']}/> //If the letter is not a whitespace, create an underline
            : <div className = {styles['letter-space-offset']}/> //If the letter is a whitespace, create spacing for the whitespace
      }
   </span>
)


class Word extends Component {
   #props
   #lettersHTML = []

   /**
    * Creates a word display for the hangman UI. It essentially takes the word, splits it into characters and creates <Letter> components from them.
    * It arranges in a way that is readable and nice to look at. This component also has built in overflow functionality, specified by the
    * properties.maxLineLength parameter. It will make line breaks where necessary.
    * @param {object} props 
    * @param {string} props.children The word to display
    * @param {number} [props.maxLineLength] The max line length to tolerate before the component starts making line breaks.
    */
   constructor(props){
      super(props);
      this.#props = props;
      this.createListElements();
   }

   /**@private */
   createListElements = () => {
      const {children: word, maxLineLength} = this.#props;
      //Creates an array of characters and converts them into <Letter> components
      var letters = word.split("");
      for (let index = 0; index < letters.length; index++){
         letters[index] = <Letter key = {index}>{letters[index]}</Letter>;
      }

      //Checks if an maxLineLength is specified. If so it overwrites the whitespaces in the letters array with line breaks, wherever the line break is necessary.
      if (maxLineLength !== undefined && word.length > maxLineLength && word.includes(' ')){
         let breakCondition = false;
         let lastIndex = 0;
         while (!breakCondition){
            let lineBreakIndex = word.substring(lastIndex, lastIndex + maxLineLength).lastIndexOf(' ') + lastIndex;
            if (lastIndex + maxLineLength >= word.length){
               breakCondition = true;
               continue;
            }

            lastIndex = lineBreakIndex;
            letters[lineBreakIndex] = <br/>;
         }
      }

      this.#lettersHTML = letters;
   }

   render(){
      return (
         <span className = {styles.word} {...this.#props}>
            {...this.#lettersHTML}
         </span>
      )
   }
}

export default Word
