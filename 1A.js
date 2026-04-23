// Write a function that will return an object like {
/*  type: ?,        // typeof
  isTruthy: ?,          
  isNull: ?,            
  isUndefined: ?,       
  isNumberLike: ?,      
  coercedToNumber: ?,   
}*/

function analyzeValue(value) {
    const type = typeof(value)
    const num  = Number(value)
    return {
    	type, isTruthy: Boolean(value), isNull: value === null , isUndefined: value === undefined, isNumberLike: typeof value !== "symbol" && !isNaN(num), coercedToNumber: Number(value) 
    }
}
console.log(analyzeValue("42"));
console.log(analyzeValue(""));
console.log(analyzeValue(null));
console.log(analyzeValue(undefined));
console.log(analyzeValue(NaN));
console.log(analyzeValue([]));
console.log(analyzeValue({}));
console.log(analyzeValue(true));
