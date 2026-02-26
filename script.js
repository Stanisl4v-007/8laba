let numbers = [1, 2, 3, 4, 5];
console.log("Задание 1: Массив чисел:", numbers);

numbers.push(6);
console.log("Задание 2: После добавления числа:", numbers);

console.log("Задание 3: Элементы массива:");
for (let i = 0; i < numbers.length; i++) {
    console.log("Элемент " + i + ": " + numbers[i]);
}

let user1 = {
    name: "Иван",
    age: 20,
    city: "Москва"
};

let user2 = {
    name: "Мария",
    age: 25,
    city: "Санкт-Петербург"
};

let user3 = {
    name: "Алексей",
    age: 22,
    city: "Казань"
};

let users = [user1, user2, user3];
console.log("Задание 5: Массив пользователей:", users);

let userListElement = document.querySelector("#userList");

function displayUsers() {
    userListElement.innerHTML = ""; // Очищаем список
    
    users.forEach(function(user) {
        let listItem = document.createElement("li");
        listItem.textContent = user.name + ", " + user.age + " лет, г. " + user.city;
        userListElement.appendChild(listItem);
    });
    
    console.log("Задание 6: Пользователи выведены на страницу");
}

let addUserName = document.querySelector("#newUserName");
let newUserAge = document.querySelector("#newUserAge");
let newUserCity = document.querySelector("#newUserCity");
let addUserBtn = document.querySelector("#addUserBtn");
let showUsersBtn = document.querySelector("#showUsersBtn");
let showNumbersBtn = document.querySelector("#showNumbersBtn");
let addNumberBtn = document.querySelector("#addNumberBtn");
let numbersResult = document.querySelector("#numbersResult");

showNumbersBtn.onclick = function() {
    numbersResult.innerHTML = "<p>Массив: [" + numbers.join(", ") + "]</p>";
    console.log("Показан массив чисел:", numbers);
};

addNumberBtn.onclick = function() {
    let newNumber = numbers.length + 1;
    numbers.push(newNumber);
    console.log("Добавлено число:", newNumber);
    console.log("Новый массив:", numbers);
    alert("Добавлено число: " + newNumber);
};

showUsersBtn.onclick = function() {
    displayUsers();
};

addUserBtn.onclick = function() {
    let name = addUserName.value.trim();
    let age = newUserAge.value.trim();
    let city = newUserCity.value.trim();

    if (name === "" || age === "" || city === "") {
        alert("Заполните все поля!");
        return;
    }

    let newUser = {
        name: name,
        age: parseInt(age),
        city: city
    };

    users.push(newUser);
    console.log("Добавлен новый пользователь:", newUser);
    console.log("Обновленный массив:", users);

    addUserName.value = "";
    newUserAge.value = "";
    newUserCity.value = "";

    displayUsers();
    
    alert("Пользователь добавлен!");
};

displayUsers();