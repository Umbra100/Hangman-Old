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
 * @param {Array<SliderSegment>} props.segments
 * @returns 
 */
const InputSlider = ({segments}) => {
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
         <input type = 'range' className = {styles.inputSlider} min = {0} max = {1000}/><br/>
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
