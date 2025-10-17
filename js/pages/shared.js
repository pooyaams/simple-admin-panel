import {addCMSData} from "../utils/db.js";
import {getData, hideModal, setData, showModal, showQuestionModal} from "../utils/utils.js";

window.addEventListener('load', () => {
    const adminName = document.querySelector('#adminName');
    const userRole = document.querySelector('#userRole');
    const logoutBtn = document.querySelector('#logoutBtn');
    const settingBtn = document.querySelector('#settingBtn');
    const editAdminInfoModal = document.querySelector('#editAdminInfoModal');
    const editAdminXBtn = document.querySelector('#editAdminXBtn');
    const error = document.querySelector('#error');
    const adminEditName = document.querySelector('#adminEditName');
    const adminEditUsername = document.querySelector('#adminEditUsername');
    const adminEditEmail = document.querySelector('#adminEditEmail');
    const adminCurrentPassword = document.querySelector('#adminCurrentPassword');
    const adminNewPassword = document.querySelector('#adminNewPassword');
    const editAdminBtn = document.querySelector('#editAdminBtn');
    const sidebarToggleBtn = document.querySelector('#sidebarToggleBtn');
    const sidebar = document.querySelector('#sidebar');
    const overlay = document.querySelector('#overlay');

    const isLogin = (JSON.parse(localStorage.getItem('cmsUser')));

    if (!isLogin && location.href !== 'login.html') location.href = 'login.html';

    document.body.classList.remove('hidden');

    const data = getData();
    if (!data) addCMSData();

    const users = data.users

    const admin = users.find(user => user.id === isLogin);
    adminName.innerHTML = admin.username;
    userRole.innerHTML = admin.role;

    // logout
    logoutBtn.addEventListener('click', () => {
        showQuestionModal('Leaving your account?', () => {
            localStorage.removeItem('cmsUser');
            location.href = 'login.html';
        })
    });

    // edit admin info (setting)
    settingBtn.addEventListener('click', () => {
        adminNewPassword.value = "";
        adminCurrentPassword.value = '';
        showModal('editAdminInfoModal');
    });
    editAdminXBtn.addEventListener('click', () => {
        hideModal('editAdminInfoModal');
    });

    adminEditName.value = admin.fullName;
    adminEditUsername.value = admin.username;
    adminEditEmail.value = admin.email;

    editAdminBtn.addEventListener('click', () => {
        const currentPassword = adminCurrentPassword.value.trim();
        let password;
        if (currentPassword !== "") {
            if (currentPassword === admin.password) {
                if (adminNewPassword.value.trim() !== "") {
                    password = adminNewPassword.value.trim();
                } else {
                    error.innerHTML = 'Please enter new password.';
                    return;
                }
            }else {
                error.innerHTML = 'Current password is incorrect.';
                return;
            }
        }else {
            password = currentPassword;
        }

        const adminIndex = users.findIndex(user => user.id === isLogin);
        users[adminIndex].fullName = adminEditName.value.trim();
        users[adminIndex].password = password;

        setData(data);

        hideModal('editAdminInfoModal');
    });

    // sidebar
    sidebarToggleBtn.addEventListener('click', () => {
        let isOpen = sidebarToggleBtn.getAttribute('aria-expanded') === 'true';

        if (isOpen) {
            sidebar.style.left = "-288px";
            overlay.classList.add('hidden');
            sidebarToggleBtn.setAttribute('aria-expanded', 'false');
            sidebarToggleBtn.innerHTML = `        
                <svg class="size-8">
                    <use href="#menu"></use>
                </svg>
            `;
        }else {
            sidebar.style.left = "0";
            overlay.classList.remove('hidden');
            sidebarToggleBtn.setAttribute('aria-expanded', 'true');
            sidebarToggleBtn.innerHTML = `        
                <svg class="size-8">
                    <use href="#x-mark"></use>
                </svg>
            `;
        }
    });
})