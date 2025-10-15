import {getData, setData} from "../utils/utils.js";
import {addCMSData} from "../utils/db.js";

const registerBtn = document.querySelector('#registerBtn');
const error = document.querySelector('#error');

const data = getData();
if (!data) addCMSData();

registerBtn.addEventListener('click', (e) => {
    const fullName = document.querySelector('#fullName').value.trim();
    const username = document.querySelector('#username').value.trim();
    const email = document.querySelector('#email').value.trim();
    const password = document.querySelector('#password').value.trim();

    if (fullName !== "" && username !== "" && email !== "" && password !== "") {
        if (username.length < 15) {
            const isDuplicate = data.users.some((user) => user.email === email || user.username === username);

            if (!isDuplicate) {
                const newUser = {
                    id: Date.now().toString() + (Math.floor(Math.random() * 10000)).toString(),
                    fullName,
                    username,
                    email,
                    password,
                    createdAt: new Date().toISOString().slice(0, 10),
                    role: "user"
                }

                data.users.push(newUser);
                setData(data);

                localStorage.setItem('cmsUser', JSON.stringify(newUser.id));
                location.href = 'index.html';
            } else {
                error.innerHTML = 'Username or Email already exists.'
            }

        } else {
            error.innerHTML = 'Username must be less then 15 characters.'
        }
    } else {
        error.innerHTML = 'please fill all fields.'
    }
})