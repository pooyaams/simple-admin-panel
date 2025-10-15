import {getData} from "../utils/utils.js";
import {addCMSData} from "../utils/db.js";

const loginBtn = document.querySelector('#loginBtn');
const error = document.querySelector('#error');

const data = getData()
if (!data) addCMSData();

loginBtn.addEventListener('click', () => {
    const emailUsername = document.querySelector('#emailUsername').value.trim();
    const password = document.querySelector('#password').value.trim();

    if (emailUsername !== "" && password !== "") {
        const user = data.users.find(user => user.email === emailUsername || user.username === emailUsername);

        if (user) {
            if (user.role !== "user") {
                if (user.password === password) {
                    localStorage.setItem('cmsUser', JSON.stringify(user.id));
                    location.href = 'index.html';
                }else {
                    error.innerHTML = 'username/email or password is incorrect.'
                }
            }else {
                error.innerHTML = 'Access denied.';
            }
        }else {
            error.innerHTML = 'User not found.';
        }

    } else {
        error.innerHTML = 'please fill all fields.';
    }
})