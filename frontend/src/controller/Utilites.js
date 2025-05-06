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


export const sendPOSTRequest = async (url, jsonData) => {
   return await fetch(url, {
      method: 'POST',
      headers: {
         'Content-Type': 'application/json'
      },
      body: (typeof jsonData == 'object')
         ? JSON.stringify(jsonData)
         : jsonData
   })
      .then(res => res.json())
      .catch(rej => console.error(rej.message))
}

export const sendGETRequest = async (url) => {
   return await fetch(url, {
      method: 'GET'
   })
      .then(res => res.json())
      .catch(rej => console.error(rej.message));
}
