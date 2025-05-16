import * as styles from '../../styling/Gameplay.module.css'

/**
 * A display that shows the current hints used
 * @param {Object} props
 * @param {String} props.labelID The ID that gets assigned to the list display label
 * @param {String} props.listID The ID that get assigned to the list containing the hints
 * @param {String[]} props.hints The hints to display
 * @param {Number} props.hintsShown Which hints to display
 * @returns {JSX.Component}
 */
const HintDisplay = ({ labelID, listID, hints, hintsShown}) => {
   var hintsHTML = [];
   //Converts the hints into html and sets their visibility according to hintsShown
   for (let index = 0; index < hints.length; index++){
      let visibilityClass = (index <= hintsShown - 1)
         ? styles.itemShown
         : styles.itemHidden;
      hintsHTML.push(
         <li key = {index} className = {styles.hintItem + ' ' + visibilityClass}>
            <div className = {styles.hintTextPrefix}>{index + 1}.</div>
            <span>{hints[index]}</span>
         </li>
      );
   }

   return (
      <> 
         <span className = {styles.hintLabel + ' ' + (hintsShown == 0
            ? styles.labelHidden
            : styles.labelShown
         )} 
         id = {labelID}>Hints</span>
         <ul id = {listID} className = {styles.hintsContainer}>
            {...hintsHTML}
         </ul>
      </>
   )
}

export default HintDisplay;

