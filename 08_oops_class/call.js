// function SetUsername(username){
//     this.username = username
// }

// function createUser(username, email, password){
//     SetUsername.call(this) // ✅ fix
    
//     this.email = email
//     this.password = password
// }

// const chai = new createUser("chai", "chai@fb.com", "123")
// console.log(chai);

// class React {
//         constructor(){
//             this.library = "React"
//             this.server = "https://localhost:300"

//             //requirement
//             document
//                 .querySelector('button')
//                 .addEventListener('click', this.handleClick.bind(this))

//         }
//         handleClick(){
//             console.log("button clicked");
//             console.log(this.server);
//         }
//     }

//     const app = new React();
//     // app.handleClick()

// function sayName(){
//    console.log(this.name)
// }

// const user = {
//    name:"Ravi"
// }

// sayName(Object.name)

// function say(){
//    console.log(this.name)
// }

// const user = {

//    name:"Ravi",

//    test:function(){

//       say.call(this)

//    }
// }

// user.test()


const user = {
   name:"Ravi",

   say(){
      console.log(this.name)
   }
}

const fn =  user.say.bind(user)



fn()