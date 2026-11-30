console.log("--closure--");
function a() {
  var x = 10;
  function b() {
    console.log(x);

  }
  return b;
}
console.log("-----------");
var z = a();
console.log(z);
z();


console.log("-- counter closure--");


function counter() {
  let count = 0;
  function increment() {
    count = count + 1;
    //return count;
    console.log(count);

  }
  return increment;
}

const count1 = counter();
const count2 = counter();
console.log(count1());
console.log(count2());
console.log(count1());
console.log(count2());
console.log(count1());


console.log("-- counter with increment, decrement, reset --");

function Counter() {
  let count = 0;
  function increment() {
    count += 1;
    return count;
  }
  function decrement() {
    count -= 1;
    return count;
  }

  function reset() {
    count = 0;
    return count;
  }

  return {
    add: increment,
    minus: decrement,
    reset: reset
  };
}

const operation = Counter();
console.log(operation.add());
console.log(operation.add());
console.log(operation.add());
console.log(operation.minus());
console.log(operation.reset());
console.log(operation.add());


console.log("-- example2:closure--");

function bankAccount() {
  let balance = 1000;
  function deposit(amount) {
    balance += amount;
    return balance;
  }
  function withdraw(amount) {

    balance -= amount
    return {
      remainingBalance: balance,
      amountWithdraw: amount
    };
  }
  function getBalance() {
    return balance;
  }
  return {
    deposit,
    withdraw,
    getBalance
  };
}
const result = bankAccount();
console.log(result.deposit(1000));
console.log(result.withdraw(500));
console.log(result.getBalance());