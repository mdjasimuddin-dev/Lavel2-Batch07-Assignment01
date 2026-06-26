// ================= Problem 01 ==============================

function filterEvenNumbers(numbers: number[]): number[] {
  return numbers.filter((num) => num % 2 === 0);
}

console.log(filterEvenNumbers([1, 2, 3, 4, 5, 6, 7, 8, 9]));

// ================= Problem 02 ==============================

function reverseString(data: string): string {
  const newData = data.split("").reverse().join("");
  console.log(newData);

  return newData;
}

reverseString("Bangladesh");

// ================= Problem 03 ==============================

type StringOrNumber = string | number;

function checkType(checkData: StringOrNumber): StringOrNumber {
  if (typeof checkData === "string") {
    return "String";
  } else {
    return "Number";
  }
}

console.log(checkType("Hello"));
console.log(checkType(80));

// ================= Problem 04 ==============================

type userData = { id: number; name: string; age: number };

function getProperty<dataType, Value extends keyof dataType>(
  UserData: dataType,
  key: Value,
): dataType[Value] {
  return UserData[key];
}

const user = { id: 1, name: "John Doe", age: 21 };

const data = getProperty(user, "name");

console.log(data);

// ================= Problem 05 ==============================

interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

function toggleReadStatus(
  book: Book,
  isRead: boolean = true,
): Book & { isRead: boolean } {
  return {
    ...book,
    isRead: isRead,
  };
}

const myBook = {
  title: "TypeScript Guide",
  author: "Jane Doe",
  publishedYear: 2024,
};

console.log(toggleReadStatus(myBook));
console.log(toggleReadStatus(myBook, false));




// ================= Problem 06 ==============================

class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
        this.name = name,
        this.age = age;
  }
}

class Student extends Person {
  grade: string;

  constructor(name: string, age : number, grade : string){

    super(name, age)
    this.grade = grade
  }

  getDetails() {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`
  }
}


const student = new Student("Alice", 20, "A");

console.log(student.getDetails());



// ================= Problem 06 ==============================

function getIntersection(array1: number[], array2: number[]) : number[] {
    return array1.filter(num => array2.includes(num));
}


const result = getIntersection([1, 2, 3, 4, 5, 6], [3, 4, 5, 6, 7]);
console.log(result);
