function getObjectList() {
    this.students = [
        {
            id: 1,
            name: "john",
            email: "john.doe@gmail.com",
            age: 25
        },
        {
            id: 2,
            name: "jane",
            email: "jane.doe@gmail.com",
            age: 20
        },
        {
            id: 3,
            name: "tim",
            email: "tim.doe@gmail.com",
            age: 25
        },
        {
            id: 4,
            name: "Bob",
            email: "john.doe@gmail.com",
            age: 25
        }

    ]

    this.addStudent = (newStudent) => {
        this.students.push(newStudent);
        return this.students;

    }
    this.findStudentById = (objectId) => {
        return this.students.find((student) => student.id === objectId);

    }
    this.changeStudentValue = (props, value, idStudent) => {
        const object = this.students.find((student) => student.id === idStudent)
        if (object) {
            object[props] = value;
        }
        return object;
    }

    this.deleteStudent = (idStudent) => {

        const studentToDelete = this.students.findIndex((student) => student.id === idStudent)
        if (studentToDelete > -1) {
            this.students.splice(studentToDelete, 1);

        }
        return this.students;

    }

}
const studentsList = new getObjectList();
console.log("Student List before adding:", studentsList);
console.log("Student List after adding:", studentsList.addStudent({
    id: 5,
    name: "Jame",
    email: "jame.doe@gmail.com",
    age: 25
}));
console.log("Studenti me id e kerkuar :", studentsList.findStudentById(5));
console.log("Studenti i shtuar me vleren e ndryshuar:", studentsList.changeStudentValue("age", 45, 4));
console.log("Lista me studente pas heqjes se nje studenti :", studentsList.deleteStudent(5));