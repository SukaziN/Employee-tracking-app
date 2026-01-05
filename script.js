//Chapter 7 project: Hooray!
class Employee {
  #names;
  #surname;
  #yearsWithCompany;
  constructor(names, surname, yearsWithCompany) {
    this.#names = names;
    this.#surname = surname;
    this.#yearsWithCompany = yearsWithCompany;
  }
  set(names, surname, yearsWithCompany) {
    this.#names = names;
    this.#surname = surname;
    this.#yearsWithCompany = yearsWithCompany;
  }
  get() {
    return this.#names, this.#surname, this.#yearsWithCompany;
  }
  displayInfo() {
    console.log(
      this.#names +
        " " +
        this.#surname +
        " has been with us for " +
        this.#yearsWithCompany +
        " years."
    );
    if (this.#yearsWithCompany < 5) {
      console.log(this.#names + " is a Junior Engineer");
    } else if (this.#yearsWithCompany >= 5 && this.#yearsWithCompany < 10) {
      console.log(this.#names + " is on probationary Senior Engineer training");
    } else {
      console.log(this.#names + " is a Senior Engineer");
    }
  }
}

let employee1 = new Employee("Janet", "Hefner", 13);
employee1.displayInfo();

let employee2 = new Employee("Lwazi", "Dlamuka", 5);
employee2.displayInfo();

let employee3 = new Employee("Oliver", "Twist", 2);
employee3.displayInfo();

let employees = [];
employees.push(employee1, employee2, employee3);
console.log(employees);

Employee.prototype.occupation = "Software Engineer"; //if you put this before declaring the employees, it crashes because you are trying to use employee1 before declaration
console.log(employee1.occupation);
