import * as styles from '../../styling/Gameplay.module.css'
import { useEffect, useRef, createContext } from 'react'

var removeListenersHandler = () => {}
const letterInputAccess = {
   removeListeners: () => removeListenersHandler()
};

/**
 * The letter input field for the user's guesses
 * @param {Object} props 
 * @param {String} [props.id] The id to assign to the textarea element
 * @param {String} [props.className] The class to add onto the textarea for other styling
 * @param {Function} [props.onLetterSubmit] Fires when the user pressed Enter to submit their letter
 * @param {Function} [props.onChange] Fires when the letter in the input field changes
 * @returns 
 */
const LetterInput = ({ id, className, onLetterSubmit = () => {}, onChange = () => {}}) => {
   const inputRef = useRef(null);
   const wheelEventReady = useRef(true);

   //Fires when any key is pressed at all during the game
   const onKeyPress = (event) => {
      const allowedChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      if (allowedChars.indexOf(event.key.toUpperCase()) !== -1){
         inputRef.current.value = event.key.toUpperCase();
         onChange(event.key.toUpperCase());
         inputRef.current.focus();
      } else {
         switch (event.key){
            case 'Enter':
               onLetterSubmit();
               break;
         }
      }
   }

   //Event handler that fires when the user scrolls while hovered over the letter box
   const onWheel = (event) => {
      inputRef.current.focus();
      if (wheelEventReady.current){
         wheelEventReady.current = false;
         setTimeout(() => {
            const values = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
            let currentValue = inputRef.current.value;

            if (currentValue == '') inputRef.current.value = 'A';
            else {
               let nextIndex;
               if (event.deltaY > 0){
                  nextIndex = values.indexOf(currentValue) + 1;
                  if (nextIndex >= values.length) nextIndex = 0;
               } else {
                  nextIndex = values.indexOf(currentValue) - 1;
                  if (nextIndex < 0) nextIndex = values.length - 1;
               }

               inputRef.current.value = values[nextIndex];
               onChange(values[nextIndex]);
            }

            wheelEventReady.current = true;
         }, 50);
      }
   }

   //When component loads, add the event listeners
   useEffect(() => {
      document.addEventListener('keypress', onKeyPress);

      inputRef.current.addEventListener('pagehide', () => {
         document.removeEventListener('keypress', onKeyPress);
      });

      removeListenersHandler = () => document.removeEventListener('keypress', onKeyPress);
   }, []);

   return (
      <textarea 
         id = {id}
         className = {styles.letterInput + ' ' + className} 
         maxLength = {1}  
         ref = {inputRef} 
         onChange = {(e) => {onChange(e.target.value)}} 
         onWheel = {onWheel}
         readOnly
      />
   )
}

export default LetterInput
export const LetterInputContext = createContext(letterInputAccess);

