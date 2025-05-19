import * as styles from '../styling/views/TitleView.module.css'
import ColorScheme from '../model/ColorScheme';
import { TransitionContext, SenderContext } from '../App';
import { useContext } from 'react';
import { wait } from '../controller/Utilites';

import Hangman, { HangmanStand } from "./generic/Hangman";
import Word from "./generic/Word";
import BackButton from './generic/BackButton';
import ChoiceButton from './titleView/ChoiceButton';

/**
 * The main screen that prompts the user to choose between singleplayer and multiplayer modes
 * @param {Object} props
 * @param {Object} props.transitions The transitions object for the screen to utilize
 * @returns {JSX.Component}
 */
const TitleView = () => {
   const transitions = useContext(TransitionContext);
   const clientUser = useContext(SenderContext);

   console.log(clientUser);
   return (
      (
         <>
            <svg viewBox = '0 0 500 500' className = {styles.backgroundGraphic} style = {{left: '0'}}>
               <path d = 'M 250 0 L 0 150 L 0 0 L 200 0 Z' fill = {ColorScheme.triangles.light}/>
               <path d = 'M 150 0 L 0 250 L 0 0 L 200 0 Z' fill = {ColorScheme.triangles.dark}/>
               <path d = 'M 100 0 L 0 125 L 0 0 L 200 0 Z' fill = {ColorScheme.triangles.white}/>
            </svg>
            <svg viewBox = '0 0 500 500' className = {styles.backgroundGraphic} style = {{right: '0'}}>
               <path d = 'M 350 200 L 250 0 L 500 0 L 500 250 L 350 200 Z' fill = {ColorScheme.triangles.light}/>
               <path d = 'M 500 400 L 375 0 L 500 0 Z' fill = {ColorScheme.triangles.dark}/>
               <path d = 'M 400 0 L 500 250 L 446 233 L 375 0 Z' fill = {ColorScheme.triangles.white}/>
            </svg>
            <svg viewBox = '0 0 100 110' id = {styles.hangman}>
               <Hangman stageShown = {9} key = {0} transform = 'translate(8, 35)' animation = 'swing'></Hangman>
               <HangmanStand key = {1} transform = 'translate(8, 0)'></HangmanStand>
            </svg>
            <div id = {styles.title}>
               <Word>Hangman</Word>
            </div>
            
            <BackButton onClick = {() => transitions.slideLeft('UsernameView')} isTransparent/>
            
            <ChoiceButton buttonVersion = 'single' onClick = {
               () => transitions.slideRight('GameSettingView', {gameType: 'singleplayer'})
            }>Single</ChoiceButton>
            <ChoiceButton 
               buttonVersion = 'dual'
               onHostClick = {() => transitions.slideRight('GameSettingView', {gameType: 'multiplayer'})}
               onJoinClick = {() => {
                  //todo - Put Websocket connect function here
                  transitions.slideRight('LoadingView', {
                     onCompletion: () => transitions.slideRight('MatchListings'),
                     task: async () => wait(3000),
                     children: 'Connecting to Server'
                  });
               }}
            >Dual</ChoiceButton>
         </>
      )
   )
}

export default TitleView
