import { Component } from "react";
import styles from '../styling/screens/UsernameScreen.module.css'

class UsernameScreen extends Component {
   constructor(props){
      super(props);
   }

   render(){
      return (
         <div id = {styles.mainContainer}>
            <label id = {styles.usernameLabel}>What's Your Username?</label><br/>
            <textarea id = {styles.usernameInput} rows = {1}/><br/><br/>
            <button id = {styles.playButton}>Play</button>
         </div>
      )
   }
}

export default UsernameScreen;
