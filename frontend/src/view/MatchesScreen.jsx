import { useState, useEffect } from "react";
import data from '../model/samplePackets/matchListings.json'

import { MatchListing } from "../model/packets/ExtendedResponsePackets";


const MatchesScreen = () => {
   const [ listings, setListings ] = useState([]);

   useEffect(() => {
      setListings(data.listings);
   }, [])

   return (
      <ul>
         {...listings.map(item => <MatchListingElement listing = {item}/>)}
      </ul>
   )
}

/**
 * 
 * @param {Object} props
 * @param {MatchListing} props.listing
 * @returns 
 */
const MatchListingElement = ({ listing }) => (
   <li key = {listing.matchID}>{listing.matchID}</li>
)

export default MatchesScreen;
