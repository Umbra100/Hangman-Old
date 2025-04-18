export const Letter = ({children: letter}) => {
   var articleContents = [
      <p className = 'letter'>{letter}</p>
   ];

   if (letter != ' ') articleContents.push(
      <div className = 'letter-underline'></div>
   );

   return (
      <article>
         {...articleContents}
      </article>
   )
}

const Word = ({children: word, maxLineLength}) => {
   var letters = word.split("");

   if (maxLineLength !== undefined){
   }
}

export default Word
