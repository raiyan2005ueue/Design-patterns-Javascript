//revealing module pattern
// this pattern is same as the module pattern but the thing is we returns object in key : value pair
// for example
//module pattern make private function and the immediately invoked function initialize first
//bankbalance variable is private so this makes privacy
//iife => immediately invoked function expression

let bank = (function () {
  let bankbalance = 10000;
  function checkbalance() {
    console.log(bankbalance);
  }
  function setbalance(val) {
    bankbalance = val;
    console.log(bankbalance);
  }
  function withdraw(val) {
    if (val < bankbalance) {
      bankbalance -= val;
      console.log(bankbalance);
    }
  }
  return {
    check: checkbalance, // we can see the propper object return key and value
    set: setbalance, // value is the functions we created
    withdr: withdraw,
  };
})();

bank.withdr(4000);
