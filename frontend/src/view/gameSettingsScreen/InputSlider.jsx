import * as styles from '../../styling/screens/GameSettingsScreen.module.css'
import { useState } from 'react';

var keyTrack = 0;

export class SliderSegment {
   constructor(displayValue, rawValue){
      this.displayValue = displayValue;
      this.rawValue = rawValue;
   }
}

/**
 * @param {Object} props 
 * @param {string} props.id 
 * @param {string} props.className
 * @param {Array<SliderSegment>} props.segments
 * @param {string} [props.labelText]
 * @returns 
 */
const InputSlider = (props) => {
   const {segments, labelText = '', id, className} = props;
   
   var segmentHTML = [];
   const segmentWidth = `${100 / segments.length}%`;
   const [value, setValue] = useState(5041);

   for (let segment of segments){
      keyTrack += 2;
      segmentHTML.push(<td className = {styles.sliderSegment} style = {{width: segmentWidth}} key = {keyTrack - 1}>{segment.displayValue}</td>);
      segmentHTML.push(<td className = {styles.sliderSeparator} key = {keyTrack}/>);
   }
   segmentHTML.pop();

   return (
      <div className = {className}>
         <label className = {styles.sliderLabelText}>{labelText}</label>
         <input 
            type = 'range' 
            id = {id} 
            name = {id} 
            className = {styles.inputSlider} 
            min = {0} 
            max = {10000}
            value = {value}
            onChange = {(event) => setValue(event.target.value)}
         />
         <br/>
         <table className = {styles.segmentTable}>
            <tbody>
               <tr>
                  {...segmentHTML}
               </tr>
            </tbody>
         </table>
      </div>
   )
}
export default InputSlider;
