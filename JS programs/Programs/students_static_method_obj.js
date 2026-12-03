//You need to create a class with the static and non-static methods as well as variables. 
// It will be a simple class of our Playwright 2x batch. 
// You will be also printing out the students. 
// Create 10 objects of students and print them. 
// Also create a print method
class playstudents{
    student;
    age;
    static college = "TTA";
    constructor(student,id){
        this.std = student;
        this.id = id;
    }
    batch1(){
        console.log(`${playstudents.college} ${this.std} is absent`);
    }
    //Static methods don't have access to instance properties (this.std), 
    // so batch2(student) now accepts a student instance and prints PlayStudents.college, 
    // PlayStudents.batch, and student.std.
    static batch2(student){
        console.log(`${playstudents.college} ${student.std} is present`);
    }
}
let uni = [new playstudents("shaina1",1),
    new playstudents("shaina2",2),
    new playstudents("shaina3",3),
    new playstudents("shaina4",4),
    new playstudents("shaina5",5),new playstudents("shaina6",6)
]
uni.forEach(s => s.batch1());
uni.forEach(s => playstudents.batch2(s));
//playstudents.batch2(uni[2]);
