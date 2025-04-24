import * as styles from '../styling/screens/GameSettingsScreen.module.css'

import InputSlider, { SliderSegment } from './gameSettingsScreen/InputSlider';

const GameSettingsScreen = () => (
   <div style = {{width: '30vw'}}>
      <InputSlider segments={[
         new SliderSegment('E', 0),
         new SliderSegment('M', 1),
         new SliderSegment('H', 2),
         new SliderSegment('SH', 3)
      ]}/>
      <InputSlider segments={[
         new SliderSegment('E', 0),
         new SliderSegment('M', 1),
         new SliderSegment('H', 2),
         new SliderSegment('SH', 3)
      ]}/>
      <InputSlider segments={[
         new SliderSegment('E', 0),
         new SliderSegment('M', 1),
         new SliderSegment('H', 2),
         new SliderSegment('SH', 3)
      ]}/>
   </div>
)

export default GameSettingsScreen;
