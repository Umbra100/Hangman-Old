import * as styles from '../../styling/Gameplay.module.css';

/**
 * A button used to submit what the user guesses
 * @param {Object} props 
 * @param {Function} [props.onClick] Fires when the user clicks the guess button
 * @returns {JSX.Component}
 */
const GuessButton = ({ id, ref, onClick }) => {
   return (
      <button 
         className = {styles.guessButton} 
         id = {id} 
         ref = {ref} 
         onClick = {onClick}
         onKeyDown = {(event) => {
            event.target.blur();
            event.preventDefault();
         }}
      />
   )
}

export default GuessButton;

