import { Component, useState } from "react";
import styles from '../../styling/screens/TitleScreen.module.css'

/**
 * Creates a button component for choosing between single and dual player modes
 * @param {object} props
 * @param {'single' | 'dual'} props.buttonVersion Which style of button to use according to the option
 */
const ChoiceButton = ({buttonVersion}) => {
   var content;

   const [joinButtonStyle, setJoinButtonStyle] = useState({bottom: '-15vh'});
   const [hostButtonStyle, setHostButtonStyle] = useState({bottom: '-27vh'});

   const onDualFocus = () => {
      setJoinButtonStyle({bottom: '0vh'});
      setHostButtonStyle({bottom: '0vh'});
   }

   const onDualBlur = () => {
      setJoinButtonStyle({bottom: '-15vh'});
      setHostButtonStyle({bottom: '-27vh'});
   }

   if (buttonVersion == 'dual'){
      content = (
         <>
            <div id = {styles.dualMenuContainer}>
               <button className = {styles.dualMenuButton} id = {styles.hostButton} style = {hostButtonStyle}>Host</button><br/>
               <button className = {styles.dualMenuButton} id = {styles.joinButton} style = {joinButtonStyle}>Join</button>
            </div>
            <button className = {styles.choiceButton} id = {styles.dual} onFocus = {onDualFocus} onBlur = {onDualBlur}>Dual</button>
         </>
      );
   } else {
      content = (
         <button className = {styles.choiceButton} id = {styles.single}>Single</button>
      )
   }

   return content;
}

export default ChoiceButton;
