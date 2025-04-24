import * as styles from '../styling/screens/GameSettingsScreen.module.css'

import InputSlider, { SliderSegment } from './gameSettingsScreen/InputSlider';

const GameSettingsScreen = () => (
   <form>
      <div id = {styles.settingsSliders}>
         <InputSlider id = 'test1' segments = {[
            new SliderSegment('E', 0),
            new SliderSegment('M', 1),
            new SliderSegment('H', 2)
         ]}/>
         <InputSlider id = 'test2' segments = {[
            new SliderSegment('E', 0),
            new SliderSegment('M', 1),
            new SliderSegment('H', 2)
         ]}/>
         <InputSlider id = 'test3' segments = {[
            new SliderSegment('E', 0),
            new SliderSegment('M', 1),
            new SliderSegment('H', 2)
         ]}/>
      </div>
   </form>
)

export default GameSettingsScreen;
