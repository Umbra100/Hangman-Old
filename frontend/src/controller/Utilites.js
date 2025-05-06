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
