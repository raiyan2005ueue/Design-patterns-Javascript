//observer pattern
class youtubechannel {
  constructor() {
    this.subscribers = [];
  }
  subscribe(user) {
    this.subscribers.push(user);
    user.update(`${user.name} , you have subscribed the channel `);
  }
  unsubscribe(user) {
    // user object stores the name and update
    this.subscribers = this.subscribers.filter((sub) => sub !== user);
    user.update(`${user.name} , you have unsubscribed the channel `); // update method from user calls
    // with user.name
  }
  notify(message) {
    this.subscribers.forEach((sub) => sub.update(message)); // that message sends to every subscribers
    //('we are clossing the channel)
  }
}
class User {
  constructor(name) {
    // 'raiyan' comes here and stores in user.name
    this.name = name;
  }
  update(data) {
    // here comes the user.name and the message and consoles
    console.log(data);
  }
}

let raiyan = new youtubechannel();
let user = new User('raiyan'); // this user variable stores the object with name and update method

raiyan.subscribe(user); // this user object goes to the unsubscribe method of youtubechannel
raiyan.notify('we are closing the channel '); // this arguments goes to youtube channel
