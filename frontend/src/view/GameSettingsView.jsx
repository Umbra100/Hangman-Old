import * as styles from '../styling/views/GameSettingsView.module.css'
import ColorScheme from '../model/ColorScheme';
import { TransitionContext } from '../App';
import { useState, useContext } from 'react';

import InputSlider, { SliderSegment } from './gameSettingsView/InputSlider';
import Hangman, { HangmanStand } from './generic/Hangman';
import Word from './generic/Word';
import BackButton from './generic/BackButton';

import matchBreakdown from '../model/samplePackets/matchBreakdown.json'

/**
 * The settings screen to choose how you want to play
 * Offers the ability to change difficulty, number of chances and number of hints
 * @param {Object} props 
 * @param {'singleplayer' | 'multiplayer'} props.gameType What game setting screen to show based on play mode
 * @param {Object} props.transitions The transitions object for the screen to utilize
 * @returns {JSX.Component}
 */
const GameSettingsView = ({ gameType }) => {
   const transitions = useContext(TransitionContext);
   const [hangmanStage, setHangmanStage] = useState(6);

   const onStartButtonClick = (event) => {
      event.preventDefault();
      //todo - Build match object with settings and what not
      if (gameType == 'singleplayer'){
         //todo - Add word request as beforeAction
         transitions.fade('SingleplayerView', {matchBreakdown});
      } else {
         //todo - Add multiplayer transition
      }
   }

   return (
      <>
         <svg viewBox = '0 0 215 215' className = {styles.backgroundGraphic} id = {styles.bgTop}>
            <path d = 'M 0 0 L 225 0 L 0 55 Z' fill = {ColorScheme.triangles.light}/>
            <path d = 'M 0 0 L 150 0 L 0 65 Z' fill = {ColorScheme.triangles.dark}/>
         </svg>
         <svg viewBox = '85 83 215 215' className = {styles.backgroundGraphic} id = {styles.bgBottom}>
            <path d = 'M 300 300 L 150 300 L 300 225 Z' fill = {ColorScheme.triangles.light}/>
            <path d = 'M 300 300 L 75 300 L 300 262.5 Z' fill = {ColorScheme.triangles.dark}/>
         </svg>
         <svg viewBox = '0 0 100 120' id = {styles.hangman}>
            <Hangman stageShown = {hangmanStage} key = {0} transform = 'translate(8, 35)' animation = 'swing'></Hangman>
            <HangmanStand key = {1} transform = 'translate(8, 0)'></HangmanStand>
         </svg>
         <div id = {styles.title}>
            <Word>{(
               gameType == 'singleplayer'
                  ? 'Game'
                  : 'Match'
            )}</Word><br/>
            <Word>Settings</Word>
         </div>
         <span id = {styles.screenLabel}>{(
            gameType == 'singleplayer'
               ? 'Singleplayer Game'
               : 'Multiplayer Game'
         )}</span>
         <form id = {styles.settingsForm}>
            <div id = {styles.settingsSliders}>
               <InputSlider className = {styles.settingSlider} id = 'difficulty' labelText = 'Difficulty' segments = {[
                  new SliderSegment('E', 'easy'),
                  new SliderSegment('M', 'medium'),
                  new SliderSegment('H', 'hard')
               ]}/>
               <InputSlider className = {styles.settingSlider} id = 'hints' labelText = 'Hints' segments = {[
                  new SliderSegment('0', 0),
                  new SliderSegment('1', 1),
                  new SliderSegment('2', 2),
                  new SliderSegment('3', 3)
               ]}/>
               <InputSlider className = {styles.settingSlider} id = 'chances' labelText = 'Chances' segments = {[
                  new SliderSegment('6', 6),
                  new SliderSegment('9', 9)
               ]} onChange = {setHangmanStage} returnType = 'customValue'/>
            </div>
            <button id = {styles.startButton} onClick = {onStartButtonClick}>{(
               gameType == 'singleplayer'
                  ? 'Play'
                  : 'Create'
            )}</button>
         </form>
         <BackButton onClick = {() => {transitions.slideLeft('TitleView')}}/>
      </>
   )
}

export default GameSettingsView;

