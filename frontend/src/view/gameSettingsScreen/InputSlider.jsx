import * as styles from '../../styling/screens/GameSettingsScreen.module.css'
import { useState } from 'react';

/**The slider segment class used for designating options for the sliders */
export class SliderSegment {
   /**
    * The slider segment class used for designating options for the sliders
    * @param {String} displayValue The value to display in the slider HTML
    * @param {Any} rawValue The raw value that this segment correlates to
    */
   constructor(displayValue, rawValue){
      this.displayValue = displayValue;
      this.rawValue = rawValue;
   }
}

/**
 * An InputSlider mainly used for customizing settings for the game
 * @param {Object} props 
 * @param {String} props.id The id that gets assigned to the input slider <input> tag
 * @param {String} props.className The classname that gets assigned to the main container of the input slider
 * @param {Array<SliderSegment>} props.segments Array of segments to use for the different slider options
 * @param {String} [props.labelText] The text used to label the slider to the right of it
 * @param {Function} [props.onChange] The event that triggers when the value of the slider gets changed
 *    Must contain a parameter to satisfy the return type
 * @param {'rawValue' | 'customValue' | 'displayValue' | 'packet'} props.returnType The return type of the 
 *    change event parameter.
 *    rawValue = The raw number value of the input slider (from 0-9999)
 *    customValue = The correlated value for that segment. Specified by the *rawValue* property in the SliderSegment
 *    displayValue = The display value for that correlated segment. Specified by the *displayValue* property in the SliderSegment
 *    packet = An object containing all tree of the values above. The keys are named after the returnType values
 * @returns {JSX.Component}
 */
const InputSlider = (props) => {
   const {segments, labelText = '', id, className, onChange, returnType = 'packet'} = props;
   
   var segmentHTML = [], keyTrack = 0;
   const segmentWidth = `${100 / segments.length}%`;
   const valueBand = 9999 / segments.length;
   const [value, setValue] = useState(5043);

   //Creates the segment HTML for the slider
   for (let segment of segments){
      keyTrack += 2;
      segmentHTML.push(<td className = {styles.sliderSegment} style = {{width: segmentWidth}} key = {keyTrack - 1}>{segment.displayValue}</td>);
      segmentHTML.push(<td className = {styles.sliderSeparator} key = {keyTrack}/>);
   }
   segmentHTML.pop();

   //This function gets called from the raw onChange event from the <input> slider tak
   //Calls the onChange parameter and passes the data necessary based on the returnType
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

