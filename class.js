class Student {
  constructor(name, course) {
    this.name = name; // initialize property
    this.course = course; // initialize property
  }

  displayInfo() {
    console.log(`Name: ${this.name}, Course: ${this.course}`);
  }
}

const student1 = new Student('Raiyan', 'BCA');
const student2 = new Student('raiyan', 'MCA');
console.log(student1);
console.log(student2);

student1.displayInfo(); // Name: Raiyan, Course: BCA
student2.displayInfo(); // Name: raiyan, Course: MCA
