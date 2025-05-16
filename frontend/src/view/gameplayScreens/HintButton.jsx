import * as styles from '../../styling/Gameplay.module.css'
import { useState } from 'react';

/**
 * The hint button that uses a hint when clicked
 * @param {Object} props 
 * @param {Number} props.hintsLeft The amount of hints left to display
 * @param {String} [props.id] The id that is assigned to the button element
 * @param {Booleans} [props.isTransparent] Whether the button appears with a little transparency
 * @param {Function} [props.onClick] What to execute when the button is pressed
 * @returns {JSX.Component}
 */
const HintButton = ({ id, hintsLeft, isTransparent = false, onClick = () => {}}) => {
   const [readoutClass, setReadoutClass] = useState(styles.readoutHidden);
   
   //Event handlers for hints button
   const onButtonHover = () => {
      setReadoutClass(styles.readoutShown);
   } 
   const onButtonLeave = () => {
      setReadoutClass(styles.readoutHidden);
   }

   return (
      <div id = {id}>
         <button 
         onMouseOver = {onButtonHover} 
         onMouseLeave = {onButtonLeave}
         onClick = {onClick}
         className = {styles.hintButton + (
            isTransparent
               ? ' ' + styles.hintButtonTransparent
               : ''
         )}>?</button>
         <span className = {styles.hintReadout + ' ' + readoutClass}>
            {hintsLeft} Hint{hintsLeft !== 1 ? 's' : ''} Left
         </span>
      </div>
   )
}

export default HintButton;

