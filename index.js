//Challenge 1: User Data Processor
//Write a JavaScript program that processes basic user information.

class User {
    constructor(name, age, IsStudent) {
	this.Name = name
	this.Age = age
	this.IsStudent = IsStudent
	this.BirthYear = new Date().getFullYear() - this.Age
    }
}

function printDescription(user, n) {
    console.log(typeof(user.BirthYear))
    console.log(`My name is ${user.Name}, I am ${user.Age} years old and it is ${user.IsStudent} that I am a student and i was born in  ${user.BirthYear}`)
    console.log(`My age in ${n} years is ${user.Age + n}`)
    if (user.Age >= 18 ) {
	console.log("Adult")
    } else {
	console.log("Minor")
    }
}


user1 = new User("Roy",  22,  true)
user2 = new User("Jack", 35,  false)

printDescription(user1, 5)
printDescription(user2, 10)
