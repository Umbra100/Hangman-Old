import * as styles from '../styling/screens/GameSettingsScreen.module.css'

import InputSlider, { SliderSegment } from './gameSettingsScreen/InputSlider';

const GameSettingsScreen = () => (
   <form>
      <div id = {styles.settingsSliders}>
         <InputSlider id = 'difficulty' labelText = 'Difficulty' segments = {[
            new SliderSegment('E', 'easy'),
            new SliderSegment('M', 'medium'),
            new SliderSegment('H', 'hard')
         ]}/>
         <InputSlider id = 'hints' labelText = 'Hints' segments = {[
            new SliderSegment('0', 0),
            new SliderSegment('1', 1),
            new SliderSegment('2', 2),
            new SliderSegment('3', 3)
         ]}/>
         <InputSlider id = 'chances' labelText = 'Chances' segments = {[
            new SliderSegment('6', 6),
            new SliderSegment('9', 9)
         ]}/>
      </div>
   </form>
)

export default GameSettingsScreen;
