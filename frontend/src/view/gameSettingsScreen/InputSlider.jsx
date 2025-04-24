import * as styles from '../../styling/screens/GameSettingsScreen.module.css'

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
 * @param {Array<SliderSegment>} props.segments
 * @param {string} [props.labelText]
 * @returns 
 */
const InputSlider = (props) => {
   const {segments, labelText = '', id} = props;
   
   var segmentHTML = [];
   const segmentWidth = `${100 / segments.length}%`;

   for (let segment of segments){
      keyTrack += 2;
      segmentHTML.push(<td className = {styles.sliderSegment} style = {{width: segmentWidth}} key = {keyTrack - 1}>{segment.displayValue}</td>);
      segmentHTML.push(<td className = {styles.sliderSeparator} key = {keyTrack}/>);
   }
   segmentHTML.pop();

   return (
      <>
         <label className = {styles.sliderLabelText} for = {id}>{labelText}</label>
         <input type = 'range' id = {id} className = {styles.inputSlider} min = {0} max = {1000}/>
         <br/>
         <table className = {styles.segmentTable}>
            <tbody>
               <tr>
                  {...segmentHTML}
               </tr>
            </tbody>
         </table>
      </>
   )
}
export default InputSlider;
