/*

Credit to @barisdogansutcu on uiverse.io for the base code for the loading wheel
This is a modified version but uses his design as the base element.

URL: https://uiverse.io/barisdogansutcu/light-rat-32

*/

import * as styles from '../../styling/screens/LoadingScreen.module.css'

/**
 * A loading wheel that's used in the loading screen.
 * @returns {JSX.Component}
 */
const LoadingWheel = () => {
   const gradientID = styles.loadingGradient;
   return (
      <svg viewBox='25 25 50 50' className = {styles.loadingWheel}>
         <linearGradient id = {gradientID}>
            <stop offset = '0%'/>
            <stop offset = '33%'/>
            <stop offset = '66%'/>
            <stop offset = '100%'/>
         </linearGradient>
         <circle r='20' cy='50' cx='50' style = {{stroke: `url(#${gradientID})`}}/>
      </svg>
   )
}

export default LoadingWheel

