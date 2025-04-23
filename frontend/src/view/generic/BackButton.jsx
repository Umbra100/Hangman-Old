import * as styles from '../../styling/BackButton.module.css'

const BackButton = ({transitionFunction}) => (
   <button className = {styles.backButton} onClick = {transitionFunction}>{'<'}</button>
)

export default BackButton;
