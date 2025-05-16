import * as styles from '../../styling/screens/TitleScreen.module.css'
import { useState } from 'react';

/**
 * Creates a button component for choosing between single and dual player modes
 * @param {Object} props
 * @param {'single' | 'dual'} props.buttonVersion Which style of button to use according to the option
 * @param {Function} props.onClick The event listener for when the SINGLEPLAYER button gets clicked.
 * @param {Function} props.onHostClick The event listener for when the host button gets clicked in the MULTIPLAYER menu.
 * @param {Function} props.onJoinClick The event listener for when the join button gets clicked in the MULTIPLAYER menu.
 * @returns {JSX.Component}
 */
const ChoiceButton = ({buttonVersion, onClick, onHostClick, onJoinClick}) => {
   var content;

   //Keeps track of the positioning for the multiplayer menu buttons
   const [joinButtonStyle, setJoinButtonStyle] = useState({bottom: '-15vh', opacity: 0, zIndex: 1});
   const [hostButtonStyle, setHostButtonStyle] = useState({bottom: '-27vh', opacity: 0, zIndex: 1});

   //Function that runs when the multiplayer button itself gets clicked.
   //Shows the host and join submenu buttons.
   const onMultiFocus = () => {
      setJoinButtonStyle({bottom: '0vh', opacity: 1, zIndex: 3});
      setHostButtonStyle({bottom: '0vh', opacity: 1, zIndex: 3});
   }

   //Function that runs when the multiplayer button itself gets clicked off of.
   //Hides the host and join submenu buttons.
   const onMultiBlur = async () => {
      await new Promise((resolve, reject) => setTimeout(resolve, 50));
      setJoinButtonStyle({bottom: '-15vh', opacity: 0, zIndex: 1});
      setHostButtonStyle({bottom: '-27vh', opacity: 0, zIndex: 1});
   }

   //Creates the button makeup based on the version parameter given
   if (buttonVersion == 'dual'){
      //Multiplayer button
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
      //Singleplayer button
      content = (
         <button className = {styles.choiceButton} id = {styles.single} onClick = {onClick}>Singleplayer</button>
      )
   }

   return content;
}

export default ChoiceButton;

