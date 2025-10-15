import {addCMSData} from "../utils/db.js";
import {getData, showQuestionModal} from "../utils/utils.js";

window.addEventListener('load', () => {
    const adminName = document.querySelector('#adminName');
    const userRole = document.querySelector('#userRole');
    const logoutBtn = document.querySelector('#logoutBtn');

    const isLogin = (JSON.parse(localStorage.getItem('cmsUser')));

    if (!isLogin && location.href !== 'login.html') location.href = 'login.html';

    document.body.classList.remove('hidden');

    const data = getData();
    if (!data) addCMSData();

    const admin = data.users.find(user => user.id === isLogin);
    adminName.innerHTML = admin.username;
    userRole.innerHTML = admin.role;

    // logout
    logoutBtn.addEventListener('click', () => {
        showQuestionModal('Leaving your account?', () => {
            localStorage.removeItem('cmsUser');
            location.href = 'login.html';
        })
    })
})