import * as styles from '../styling/screens/GameSettingsScreen.module.css'
import ColorScheme from '../model/ColorScheme';
import { useState } from 'react';

import InputSlider, { SliderSegment } from './gameSettingsScreen/InputSlider';
import Hangman, { HangmanStand } from './generic/Hangman';

const GameSettingsScreen = () => {
   const [hangmanAppearanceClass, setHangmanAppearanceClass] = useState('withClothing');

   const onChancesChange = (value) => {
      if (value == 6) setHangmanAppearanceClass('noClothing')
      else setHangmanAppearanceClass('withClothing');
   }

   return (
      <>
         <svg viewBox = '0 0 500 500' className = {styles.backgroundGraphic} style = {{left: '0'}}>
            <path d = 'M 250 0 L 0 150 L 0 0 L 200 0 Z' fill = {ColorScheme.triangles.light}/>
            <path d = 'M 150 0 L 0 250 L 0 0 L 200 0 Z' fill = {ColorScheme.triangles.dark}/>
            <path d = 'M 100 0 L 0 125 L 0 0 L 200 0 Z' fill = {ColorScheme.triangles.white}/>
         </svg>
         <svg viewBox = '0 0 100 110' id = {styles.hangman} className = {styles[hangmanAppearanceClass]}>
            <Hangman stage = {9} key = {0} transform = 'translate(8, 35)' hasAnimation={true}></Hangman>
            <HangmanStand key = {1} transform = 'translate(8, 0)'></HangmanStand>
         </svg>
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
               ]} onChange = {onChancesChange} returnType = 'customValue'/>
            </div>
         </form>
      </>
   )
}

export default GameSettingsScreen;
