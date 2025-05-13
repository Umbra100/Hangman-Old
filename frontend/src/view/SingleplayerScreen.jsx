import * as styles from '../styling/screens/SingleplayerScreen.module.css'
import MatchBreakdown from '../model/MatchBreakdown'

/**
 * The gameplay screen for singleplayer matches
 * @param {Object} props 
 * @param {MatchBreakdown} props.matchBreakdown The information breakdown of the match to create.
 * Only accepts breakdowns that have the type 'singleplayer'
 * @returns {JSX.Component}
 */
const SingleplayerScreen = ({ matchBreakdown }) => {
   if (matchBreakdown.type !== 'singleplayer') throw new EvalError('Invalid type value, \'singleplayer\' expected.');
   
   
   return (
      <>
         <div></div>
      </>
   )
}

export default SingleplayerScreen;
