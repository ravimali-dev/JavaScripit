// function reguler() {
//     let name = "ravi"
//     const arrowInside = () => {
//       console.log(this.name);
//     };
//     arrowInside();
// }
// reguler()

function* genFunc() {
  console.log("A");
  console.log("B");
  yield;
  console.log("C");
}

let gen = genFunc();
gen.next()

