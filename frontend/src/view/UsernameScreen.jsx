import styles from '../styling/screens/UsernameScreen.module.css'

const UsernameScreen = () => (
   <div id = {styles.mainContainer}>
      <label id = {styles.usernameLabel}>What's Your Username?</label><br/>
      <textarea id = {styles.usernameInput} rows = {1}/><br/><br/>
      <button id = {styles.playButton}>Play</button>
   </div>
)

export default UsernameScreen;
