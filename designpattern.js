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
    checkbalance,
    setbalance,
    withdraw,
  };
})();

bank.setbalance(5000);
