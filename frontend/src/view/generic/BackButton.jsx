import * as styles from '../../styling/BackButton.module.css'

/**
 * A back button mostly used for returning to previous screens
 * @param {Object} props
 * @param {Function} props.onClick The event to fire when the back button gets clicked
 * @param {Boolean} [props.isTransparent] Whether or not to add some transparency to the back button
 * @returns 
 */
const BackButton = ({onClick, isTransparent = false}) => (
   <button className = {styles.backButton + (
      isTransparent
         ? ' ' + styles.backButtonTransparent
         : ''
   )} onClick = {onClick}>{'<'}</button>
)

export default BackButton;
