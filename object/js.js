let challa = {
  name: "challa",
  age: 8,
};
console.log(challa);
// objects using constractuer function by blue print
function PersonF(name, age) {
  this.name = name;
  this.age = age;
}
var abe = new PersonF("abebe", 19);
PersonF.prototype.getName = function () {
  return this.name;
};
console.log(abe);
console.log(abe.getName());
// class based object by using ES6
class Person {
  constructor(name, age, sex) {
    this.name = name;
    this.age = age;
    this.sex = sex;
  }
  getName() {
    return this.name;
  }
}
var al = new Person("almaz", 23, "F");
console.log(al);
console.log(al.getName());
// class based inheritance
class Student extends Person {
  constructor(grade, department, name, age) {
    super(name, age);
    this.grade = grade;
    this.department = department;
  }
}
const someStudent = new Student("a", "cs", "abe", 23);
console.log(someStudent);
console.log(someStudent.getName());
// arry destructing
let a = [10, 20, 30];
let [b, c] = [10, 20];
console.log(c);
// arry destructing for objects
let user = {
  id: 42,
  is_verified: true,
};
const { is_verified, id } = user;
console.log(is_verified);
