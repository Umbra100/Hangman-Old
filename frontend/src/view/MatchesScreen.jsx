import * as styles from '../styling/screens/MatchesScreen.module.css'
import { useState, useEffect, useContext } from "react";
import data from '../model/samplePackets/matchListings.json'

import BackButton from './generic/BackButton';
import { MatchListing } from "../model/packets/ExtendedResponsePackets";
import { TransitionContext } from '../App';

import { capitalizeString } from '../controller/Utilites';

/**Screen used to display the current multiplayer matches. Both ongoing and available */
const MatchesScreen = () => {
   const [ listings, setListings ] = useState([]);
   const transitions = useContext(TransitionContext);

   //Sets the listings data on component load
   //todo - Connect with server
   useEffect(() => {
      setListings(data.listings);
   }, [])

   return (
      <>
         <h1 id = {styles.header}>
            <span>Current Matches</span>
            <div id = {styles.headerUnderline}/>
         </h1>
         <table id = {styles.matchesHeader}>
            <tbody>
               <tr>
                  <th>Status</th>
                  <th>Players</th>
                  <th></th>
                  <th>Difficulty</th>
                  <th>Chances</th>
                  <th>Hints</th>
               </tr>
            </tbody>
         </table>
         <ul id = {styles.matchList}>
            {...listings.map(listing => <MatchListingElement listing = {listing} key = {listing.matchID}/>)}
         </ul>
         <span id = {styles.matchesFooter}>- - - - - - - - - - - -  Nothing More To See  - - - - - - - - - - - -</span>
         <BackButton onClick = {() => transitions.slideLeft('TitleScreen')} isTransparent/>
      </>
   )
}

/**
 * Creates an individual match listing li element. Displays all important info related to the match.
 * @param {Object} props
 * @param {MatchListing} props.listing The match information for this individual listing
 * @returns {JSX.Component}
 */
const MatchListingElement = ({ listing }) => {
   var indicatorClass = styles.statusIndicator + ' ';
   var settingClass = styles.settingDisplay + ' ';
   var buttonClass = styles.listingButton + ' ';
   var buttonContent;
   var usernameContent;
   
   //Assigns the color scheme according to the match status
   if (listing.matchInfo.status !== 'waiting'){
      indicatorClass += styles.redStatus;
      settingClass += styles.redStatus;
      buttonClass += styles.closedStatus;
      buttonContent = 'Full';
      usernameContent = (
         <>
            {listing.matchInfo.playerOne.username}
            <span className = {styles.versusIndicator}>vs</span>
            {listing.matchInfo.playerTwo.username}
         </>
      )
   } else {
      indicatorClass += styles.blueStatus;
      settingClass += styles.blueStatus;
      buttonClass += styles.openStatus;
      buttonContent = 'Join';
      usernameContent = (
         <>
            {listing.matchInfo.playerOne.username}
         </>
      )
   }

   return (
      <li className = {styles.matchListing}>
         <table>
            <tbody>
               <tr>
                  <td><div className = {indicatorClass}></div></td>
                  <td>
                     <span className = {styles.username}>{usernameContent}</span><br/>
                     <span className = {styles.status}>{capitalizeString(listing.matchInfo.status)}</span>
                  </td>
                  <td className = {settingClass}><span>{listing.matchSettings.difficulty}</span></td>
                  <td className = {settingClass}><span>{listing.matchSettings.numberOfChances}</span></td>
                  <td className = {settingClass + ' ' + styles.borderRight}><span>{listing.matchSettings.numberOfHints}</span></td>
                  <td>
                     <button className = {buttonClass}>{buttonContent}</button>
                  </td>
               </tr>
            </tbody>
         </table>
      </li>
   )
}

export default MatchesScreen;

