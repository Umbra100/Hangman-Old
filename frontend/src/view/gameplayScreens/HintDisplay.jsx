import * as styles from '../../styling/Gameplay.module.css'

/**
 * 
 * @param {Object} props
 * @param {String[]} props.hints
 * @param {Number} props.hintsShown 
 * @returns 
 */
const HintDisplay = ({ labelID, listID, hints, hintsShown}) => {
   var hintsHTML = [];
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
