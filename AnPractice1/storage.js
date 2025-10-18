export const PI = 3.14159;

export function getCircumference(radius) {
  return 2 * PI * radius;

}

export function getArea(radius) {
  return PI * radius * radius;
}

export function getVolumne(radius) {
  return (4 / 3) * PI * radius * radius * radius;
}

//button addeventlistener


let buttons = document.querySelectorAll(".mybtn");

buttons.forEach(button => {
    button.classList.add("enabled");
});

buttons.forEach(button => {
    button.addEventListener("mouseover", event => {
        event.target.classList.add("hover");
    });

    button.addEventListener("mouseout", event => {
        event.target.classList.remove("hover");
    });
});

buttons.forEach(button => {
    button.addEventListener("click", event => {
        if (event.target.classList.contains("disabled")) {
            event.target.textContent += "😂"

        } else { event.target.classList.replace("enabled", "disabled") }
    });
});



//async await example

function walkDog() {

    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const dogWalked = true;
            if (dogWalked) {
                resolve("U walk the dog");
            } else {
                reject("You didnt walk the dog");
            }

        }, 1500);
    });
}




function cleankitchen() {
    return new Promise((resolve, reject) => {

        setTimeout(() => {
            const clean = true;
            if (clean) {
                resolve("I have cleaned the kitchen");
            } else {
                reject("You didnt clean the kitchen");
            }

        }, 2500);
    });
}
function takeoutTrash() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const takeoutTrash = true;
            if (takeoutTrash) {
                resolve("I have take out the trash");
            }
            else {
                reject("You didnt take out the trash");
            }

        }, 1500);
    });
}


async function doChores(){
    try{
    const walkDogResult=await walkDog();
    console.log(walkDogResult);

    const cleanKitchenResult=await cleankitchen();
    console.log(cleanKitchenResult);

    const takeoutTrashResult=await takeoutTrash();
    console.log(takeoutTrashResult);


    setTimeout(() => {
        console.log("You have finished all the chores!");
    }, 2000);
}
    catch (error) {
        console.error(error);
    }
   



}

doChores();

//walkDog()
   // .then(value => {
    //    console.log(value);
       // return cleankitchen();
   // })
   // .then(value => {
      //  console.log(value);
      //  return takeoutTrash();
  //  })
    //.then(value => {
       // console.log(value);
       // console.log("You have finished all the chores!");
   // })
  //  .catch(error => {
     //   console.error(error);
  //  });

  function generatePassword(length, includeLowercase, includeUppercase, includeNumbers, includeSymbols) {


    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()_+[]{}|;:,.<>?';
    let allowedChars = "";

    let password = [];

    if (includeLowercase) {
        allowedChars += lowercase;
        password.push(lowercase[Math.floor(Math.random() * lowercase.length)]);
    }
    if (includeUppercase) {
        allowedChars += uppercase;
        password.push(uppercase[Math.floor(Math.random() * uppercase.length)]);
    }
    if (includeNumbers) {
        allowedChars += numbers;
        password.push(numbers[Math.floor(Math.random() * numbers.length)]);
    }
    if (includeSymbols) {
        allowedChars += symbols;
        password.push(symbols[Math.floor(Math.random() * symbols.length)]);
    }

    if (length <= 0) {
        return `(Password must be at least 1 character long)`;
    }
    if (allowedChars.length === 0) {
        return `(At least one character type must be selected)`;
    }

    // Fill the rest of the password randomly
    while (password.length < length) {
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        password.push(allowedChars[randomIndex]);
    }

    // Shuffle so guaranteed chars aren’t always at the start
    password = password.sort(() => Math.random() - 0.5);

    return password.join('');
}

const passwordLength = 12;

const includeLowercase = true;
const includeUppercase = true;
const includeNumbers = true;
const includeSymbols = true;


const password = generatePassword(passwordLength, includeLowercase, includeUppercase, includeNumbers, includeSymbols);


console.log(`Generated Password:${password}`);



class Person {
    constructor(firstname, lastname, age) {
        this.firstname = firstname;
        this.lastname = lastname;
        this.age = age;
    }

    set firstname(newfirstname) {
        if (typeof newfirstname === 'string' && newfirstname.length > 0) {
            this._firstname = newfirstname;

        } else {
            console.error("First name must be string and non-empty");
        }
    }
    set lastname(newlastname) {
        if (typeof newlastname === 'string' && newlastname.length > 0) {
            this._lastname = newlastname;
        } else {
            console.error("Last name must be string and non-empty");
        }

    }
    set age(newage) {
        if (typeof newage === 'number' && newage >= 0) {
            this._age = newage;
        } else {
            console.error("Age must be a positive number");
        }
    }

    get firstname() {
        return this._firstname;
    }
    get lastname() {
        return this._lastname;
    }

    get fullname() {
        return `${this._firstname} ${this._lastname}`;
    }
    get age() {
        return `${this.fullname} is ${this._age} years old`; // ✅ fixed
    }
}
    
const person = new Person("John", "Ha", 30);


console.log(person.firstname);

console.log(person.lastname);

console.log(person.fullname);

console.log(person.age);



const cards = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];



shuffle (cards);


console.log(cards);

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const random = Math.floor(Math.random() * (i + 1));
        [array[i], array[random]] = [array[random], array[i]];
    }   }


    function createCounter() {

        let score = 0;
    
        function increaseScore(points) {
    
            score += points;
            console.log(`+ ${points} pts`);
        }
    
        function descreaseScore(points) {
    
            score -= points;
            console.log(`-${points} pts`);
        }
    
        function getScore() {
            return score;
        }
        return { getScore, increaseScore, descreaseScore };
    
    }
    
    
    const counter = createCounter();
    
    counter.increaseScore(5);
    
    counter.descreaseScore(3);
    counter.increaseScore(10);
    counter.descreaseScore(2);
    counter.increaseScore(8);
    
    
    console.log(`The final score is : ${counter.getScore() } pts`)
    
    
    
    const myBox=document.getElementById("myBox");

const moveamount=10;
let x=0;
let y=0;

document.addEventListener("keydown", event=>{
    myBox.textContent="😎"
    myBox.style.backgroundColor="lightgreen";
})

document.addEventListener("keyup", event=>{
    myBox.textContent="😴"
    myBox.style.backgroundColor="tomato";
})




document.addEventListener("keydown",event=>{
    if(event.key.startsWith("Arrow")){
        event.preventDefault()
        switch(event.key){
            case "ArrowUp":
                y-=moveamount;
                break;
            case "ArrowDown":
                y+=moveamount;
                break;
            case "ArrowLeft":
                x-=moveamount;
                break;
            case "ArrowRight":
                x+=moveamount;
                break;
        }    
    
        myBox.style.top=`${y}px`;
        myBox.style.left=`${x}px`;

    }
});
