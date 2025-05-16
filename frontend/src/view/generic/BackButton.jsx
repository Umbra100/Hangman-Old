import * as styles from '../../styling/BackButton.module.css'

/**
 * A back button mostly used for returning to previous screens
 * @param {Object} props
 * @param {Function} props.onClick The event to fire when the back button gets clicked
 * @param {String} [props.id] ID to assign to button element
 * @param {Boolean} [props.isTransparent] Whether or not to add some transparency to the back button
 * @returns 
 */
const BackButton = ({onClick, isTransparent = false, id}) => (
   <button className = {styles.backButton + (
      isTransparent
         ? ' ' + styles.backButtonTransparent
         : ''
   )} onClick = {onClick} id = {id}>{'<'}</button>
)

export default BackButton;

