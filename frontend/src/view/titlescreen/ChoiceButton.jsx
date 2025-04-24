import * as styles from '../../styling/screens/TitleScreen.module.css'
import { useState } from 'react';

/**
 * Creates a button component for choosing between single and dual player modes
 * @param {Object} props
 * @param {'single' | 'dual'} props.buttonVersion Which style of button to use according to the option
 * @param {Function} props.onClick
 * @param {Function} props.onHostClick
 * @param {Function} props.onJoinClick
 */
const ChoiceButton = ({buttonVersion, onClick, onHostClick, onJoinClick}) => {
   var content;

   const [joinButtonStyle, setJoinButtonStyle] = useState({bottom: '-15vh', opacity: 0, zIndex: 1});
   const [hostButtonStyle, setHostButtonStyle] = useState({bottom: '-27vh', opacity: 0, zIndex: 1});

   const onMultiFocus = () => {
      setJoinButtonStyle({bottom: '0vh', opacity: 1, zIndex: 3});
      setHostButtonStyle({bottom: '0vh', opacity: 1, zIndex: 3});
   }

   const onMultiBlur = () => {
      setJoinButtonStyle({bottom: '-15vh', opacity: 0, zIndex: 1});
      setHostButtonStyle({bottom: '-27vh', opacity: 0, zIndex: 1});
   }

   if (buttonVersion == 'dual'){
      content = (
         <>
            <div id = {styles.multiMenuContainer}>
               <button onClick = {onHostClick} className = {styles.multiMenuButton} style = {hostButtonStyle}>Host</button><br/>
               <button onClick = {onJoinClick} className = {styles.multiMenuButton} id = {styles.joinButton} style = {joinButtonStyle}>Join</button>
            </div>
            <button className = {styles.choiceButton} id = {styles.multi} onFocus = {onMultiFocus} onBlur = {onMultiBlur}>Multiplayer</button>
         </>
      );
   } else {
      content = (
         <button className = {styles.choiceButton} id = {styles.single} onClick = {onClick}>Singleplayer</button>
      )
   }

   return content;
}

export default ChoiceButton;
