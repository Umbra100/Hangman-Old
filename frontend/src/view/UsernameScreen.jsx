import * as styles from '../styling/screens/UsernameScreen.module.css'
import ColorScheme from '../model/ColorScheme';
import { TransitionContext } from '../App';
import { useContext } from 'react';

/**
 * The screen that shows a Username input for the game.
 * A username is needed in order to organize the multiplayer mode.
 * @param {Object} props 
 * @param {Object} props.transitions The transitions object for the screen to utilize
 * @returns {JSX.Component}
 */
const UsernameScreen = () => {
   const transitions = useContext(TransitionContext);
   return (
      <>
         <svg viewBox = '0 0 500 500' className = {styles.backgroundGraphic} style = {{right: '0'}}>
            <path d = 'M 350 200 L 250 0 L 500 0 L 500 250 L 350 200 Z' fill = {ColorScheme.triangles.light}/>
            <path d = 'M 500 400 L 375 0 L 500 0 Z' fill = {ColorScheme.triangles.dark}/>
            <path d = 'M 40 0 L 500 250 L 446 233 L 375 0 Z' fill = {ColorScheme.triangles.white}/>
         </svg>
         <div id = {styles.mainContainer}>
            <label id = {styles.usernameLabel}>What's Your Username?</label><br/>
            <textarea id = {styles.usernameInput} rows = {1}/><br/><br/>
            <button id = {styles.playButton} onClick = {() => transitions.slideRight('TitleScreen')}>Play</button>
         </div>
      </>
   )
}

export default UsernameScreen;
