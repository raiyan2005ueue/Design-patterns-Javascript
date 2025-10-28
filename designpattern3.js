//factory function pattern
// ek function banate jo objects create karta hai (factory = object banane ki machine)

// factory function pattern ek aisa design pattern hai jisme hum ek simple funcion likhte hai
// jo naye objects banakar return karta hai, bina class ya keyword use kiye

// is pattern ka main idea hai => object creation ko ek function ke through control karna

//har bar jab tum factory function call karte ho , tumhe ek naya object milta hai jisme apne
// methods aur (agar chaho to ) private data ho skta hai

//yeh pattern speciallly usefull hai jab tumhe ek hi type k bohot sare objects chahiye ,
// jaise , users , products , tasks etc

function createproduct(name, price) {
  let stock = 10;
  return {
    name,
    price,
    buy(qty) {
      if (qty <= stock) {
        stock -= qty;
        console.log(`${qty} piece booked ${stock} piece are left !!`);
      } else {
        console.log(`we only have ${stock} piece`);
      }
    },
    refill(qty) {
      stock += qty;
      console.log(`refilled the stock ${stock} pieces now `);
    },
  };
}

let phone = createproduct('s24', 125000);
phone.buy(4);
