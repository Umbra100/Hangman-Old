import * as styles from '../../styling/BackButton.module.css'

const BackButton = ({onClick, isTransparent = ''}) => (
   <button className = {styles.backButton + (
      isTransparent
         ? ' ' + styles.backButtonTransparent
         : ''
   )} onClick = {onClick}>{'<'}</button>
)

export default BackButton;
