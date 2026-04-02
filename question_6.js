class student {
    constructor(name, grade) {
        this.name = name;
        this.grade = grade;
    }

    checkresults() {
        if (this.grade >= 70) {
            return "pass";
        } else {
            return "fail";
        }
    }
}
   const myStudent = new student("Edwin", 85);
console.log(myStudent.checkresults());
