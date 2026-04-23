function memoize(fn) {
    //We need to cache the value once calculated, cache that store the calculation
    let cache = Object.create(null) 
    return async function (...args) {
	const key = JSON.stringify(args)
	if (key in cache) {
	    console.log("Fetching from cache...")
	    return cache[key]
	}

	try {
	    const result = fn(args)
	    cache[key] = result
	    return result
	} catch(err) {
	    delete cache[key]
	    throw err
	}
    }
}

function slowSquare(n) {
    console.log("Computing square...")
    return n * n
}


const fastSquare = memoize(slowSquare)
console.log(fastSquare(5))
console.log(fastSquare(5))
console.log(fastSquare(10))
console.log(fastSquare(10))

const obj1 = {a:1, b:2};
const obj2 = {b:2, a:1};

fastSquare(obj1); // works?
fastSquare(obj2); // same cache or not?
