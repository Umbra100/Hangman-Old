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
 * @param {String} props.id 
 * @param {String} props.className
 * @param {Array<SliderSegment>} props.segments
 * @param {String} [props.labelText]
 * @param {Function} [props.onChange]
 * @param {'rawValue' | 'customValue' | 'displayValue' | 'packet'} props.returnType
 * @returns 
 */
const InputSlider = (props) => {
   const {segments, labelText = '', id, className, onChange, returnType = 'packet'} = props;
   
   var segmentHTML = [];
   const segmentWidth = `${100 / segments.length}%`;
   const valueBand = 9999 / segments.length;
   const [value, setValue] = useState(5045);

   for (let segment of segments){
      keyTrack += 2;
      segmentHTML.push(<td className = {styles.sliderSegment} style = {{width: segmentWidth}} key = {keyTrack - 1}>{segment.displayValue}</td>);
      segmentHTML.push(<td className = {styles.sliderSeparator} key = {keyTrack}/>);
   }
   segmentHTML.pop();

   const updateValue = (event) => {
      setValue(event.target.value);
      if (onChange !== undefined){
         let returnValue;
         switch (returnType){
            case 'rawValue':
               returnValue = event.target.value;
               break;
            case 'customValue':
               returnValue = segments[Math.floor(event.target.value / valueBand)].rawValue;
               break;
            case 'displayValue':
               returnValue = segments[Math.floor(event.target.value / valueBand)].displayValue;
               break;
            case 'packet':
               returnValue = {
                  rawValue: event.target.value,
                  customValue: segments[Math.floor(event.target.value / valueBand)].rawValue,
                  displayValue: segments[Math.floor(event.target.value / valueBand)].displayValue
               }
               break;
         }
         onChange(returnValue);
      }
   }

   return (
      <div className = {className}>
         <label className = {styles.sliderLabelText}>{labelText}</label>
         <input 
            type = 'range' 
            id = {id} 
            name = {id} 
            className = {styles.inputSlider} 
            min = {0} 
            max = {9999}
            value = {value}
            onChange = {updateValue}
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
