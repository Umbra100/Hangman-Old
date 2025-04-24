import * as styles from '../styling/screens/GameSettingsScreen.module.css'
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
