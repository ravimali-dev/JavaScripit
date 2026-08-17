function reguler() {
    let name = "ravi"
    const arrowInside = () => {
      console.log(this.name);
    };
    arrowInside();
}
reguler()

