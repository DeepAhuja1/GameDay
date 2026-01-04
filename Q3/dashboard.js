const btn = document.querySelector(".btn")
const search = document.querySelector(".search")
const sort = document.querySelector(".sort")
let stable = document.querySelector("#studentInfo")

let students = {
    Jack: 100,
    Vineet: 50,
    Dhiren: 70,
    Bob: 72,
    Alice: 85,
}
RenderStudents(students)

function RenderStudents(students)
{
     stable.innerHTML = ""

    let th1 = document.createElement("th");
    th1.textContent = "Name";
    th1.style.width = "300px"
    th1.style.color = "black"
    stable.appendChild(th1);
    let th2 = document.createElement("th");
    th2.textContent = "Score";
    th2.style.color = "black"

    stable.appendChild(th2)
    for (let student in students) {
        let name = student;

        let marks = students[student];
        let row = document.createElement("tr")
        let td1 = document.createElement("td")
        let td2 = document.createElement('td')
        console.log(marks)
        td1.textContent = name;
        td2.textContent = marks;
        td1.style.color = "black"
        td2.style.color = "black"

        row.appendChild(td1)
        row.appendChild(td2)
        stable.appendChild(row);
    }
}

let sortedStudents = Object.fromEntries(
    Object.entries(students).sort((a, b) => b[1] - a[1])
)

btn.addEventListener('click', ()=>
{
    RenderStudents(sortedStudents)
})

search.addEventListener('keypress', (event) => {

    if (event.key == "Enter") {
        let name = search.value
    
        console.log(typeof name)
        for (let student in students) {
            if (student.includes(name)) {
                stable.innerHTML = ""

                let th1 = document.createElement("th");
                th1.textContent = "Name";
                th1.style.width = "300px"
                th1.style.color = "black"
                stable.appendChild(th1);
                let th2 = document.createElement("th");
                th2.textContent = "score";
                th2.style.color = "black"
                stable.appendChild(th2)
                let name = student[0];
                let marks = student[1];
                let row = document.createElement("tr")
                let td1 = document.createElement("td")
                let td2 = document.createElement('td')
                console.log(marks)
                td1.textContent = name;
                td2.textContent = marks;
                td1.style.color = "black"
                td2.style.color = "black"
                row.appendChild(td1)
                row.appendChild(td2)
                stable.appendChild(row);
            }
        }
    }
})