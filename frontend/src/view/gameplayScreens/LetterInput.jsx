import * as styles from '../../styling/Gameplay.module.css'
import { useEffect, useRef } from 'react'

/**
 * The letter input field for the user's guesses
 * @param {Object} props 
 * @param {String} [props.id] The id to assign to the textarea element
 * @param {String} [props.className] The class to add onto the textarea for other styling
 * @param {Function} [props.onLetterSubmit] Fires when the user pressed Enter to submit their letter
 * @param {Function} [props.onChange] Fires when the letter in the input field changes
 * @returns 
 */
const LetterInput = ({ id, className, onLetterSubmit, onChange }) => {
   const inputRef = useRef(null);

   const onKeyPress = (event) => {
      const allowedChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      if (allowedChars.indexOf(event.key.toUpperCase()) !== -1){
         inputRef.current.value = event.key.toUpperCase();
         inputRef.current.focus();
      } else {
         switch (event.key){
            case 'Enter':
               onLetterSubmit();
               break;
         }
      }
   }

   useEffect(() => {
      document.addEventListener('keypress', onKeyPress);

      inputRef.current.addEventListener('beforeunload', () => {
         document.removeEventListener('keypress', onKeyPress);
      });
   }, []);

   return (
      <textarea className = {styles.letterInput + ' ' + className} maxLength = {1} readOnly ref = {inputRef} onChange = {onChange} id = {id}/>
   )
}

export default LetterInput
