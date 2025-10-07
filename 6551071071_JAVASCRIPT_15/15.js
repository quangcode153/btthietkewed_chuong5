let User={
    Name:"Max",
    Age:20,
}
alert(`thong tin user la:
    name:${User.Name}
    tuoi:${User.Age}
    `);
User.Surname="Lee";
User.Age=30;
alert(`thong tin user la:
    name:${User.Name}
    tuoi:${User.Age}
    Surname:${User.Surname}
    `);