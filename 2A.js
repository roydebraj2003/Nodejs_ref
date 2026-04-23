// To handle async function in the first iteration it returns a promise and the next function recieves a promise which will break it logically we need to resvole and send the resolved value
async function pipeAsync(value, ...fns) {
    let result = value;

    for (const fn of fns) {
        result = await fn(result);
    }

    return result;
}

function pipe(value, ...fns){
    //[function, function, ...]
    const num = Number(value)
    return fns.reduce((acc, fn, index) => {
	if (typeof fn !== "function") {
	    throw new TypeError(`Argument at index: ${index} is not a function`)
	}
	try {
	    return fn(acc)
	} catch(err) {
	    throw new Error(`Error occured at function index: ${index}: ${err}`)
	}
    }, num)
}

console.log(pipe(5, x => x + 1, x => x * 2)); // normal

//console.log(pipe(5, x => x + 1, null)); // should throw

//console.log(pipe(5, x => x + 1, x => x.y.z)); // controlled error
console.log(await pipeAsync(5, async x => x + 1, async x => x + 2, async x => x * x))
console.log(await pipe(5, async x => x + 1, async x => x + 2, async x => x * x))

