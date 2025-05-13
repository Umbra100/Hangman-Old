/**
 * Copies the properties of one object and absorbs them into another
 * @param {Object} targetObject The target object to absorb properties into.
 * @param {Object} sourceObject The source object to absorb properties from
 */
export const absorbObjectProperties = (targetObject, sourceObject) => {
   const keys = Object.keys(sourceObject);
   const values = Object.values(sourceObject);

   for (let index = 0; index < keys.length; index++){
      let key = keys[index];
      let value = values[index];
      switch (typeof sourceObject[key]){
         case 'symbol':
         case 'function':
            break;
         case 'object':
            if (Array.isArray(sourceObject[key])) targetObject[key] = [];
            else targetObject[key] = {};
            
            absorbObjectProperties(targetObject[key], sourceObject[key]);
            break;
         default:
            targetObject[key] = value;
      }
   }
}

/**
 * Capitalizes the first letter of an inputted string
 * @param {String} str The string to capitalize
 * @returns {String} The capitalized string
 */
export const capitalizeString = (str) => (str.charAt(0).toUpperCase() + str.slice(1));

// /**
//  * 
//  * @param {String} str 
//  * @param {Number} charLimit 
//  */
// export const breakStringOnCharacterLimit = (str, charLimit) => {
//    var words = str.split(' ');
//    var resultArray = [[], []];
//    var totalLength = 0;
//    var breakingIndex = 0;

//    for (let index = 0; index < words.length; index++){
//       totalLength += words[index].length + 1;
//       if (totalLength > charLimit + 1){
//          breakingIndex = index;
//          break;
//       } else {
//          resultArray[0].push(words[index]);
//       }
//    }

//    resultArray[1] = words.slice(breakingIndex);
//    return resultArray;
// }

/**
 * Sends a post request to a given URL
 * @param {String} url The URL to send the post request to
 * @param {String} data The data to post. Can either be a string or an object. If it is an object, it will attempt to stringify it.
 * @returns {Object} The data received from the post request in an object
 */
export const sendPOSTRequest = async (url, data) => {
   return await fetch(url, {
      method: 'POST',
      headers: {
         'Content-Type': 'application/json'
      },
      body: (typeof data == 'object')
         ? JSON.stringify(data)
         : data
   })
      .then(res => res.json())
      .catch(rej => console.error(rej.message))
}

/**
 * Sends a get request to a given url
 * @param {String} url The URL to send the get request to
 * @returns {Object} The data returned from the get request in an object
 */
export const sendGETRequest = async (url) => {
   return await fetch(url, {
      method: 'GET'
   })
      .then(res => res.json())
      .catch(rej => console.error(rej.message))
}
