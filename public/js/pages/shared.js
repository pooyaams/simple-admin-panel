import {addCMSData} from "../utils/db.js";
import {getData} from "../utils/utils.js";

window.addEventListener('load', () => {
    const isLogin = (JSON.parse(localStorage.getItem('cmsUser')));

    if (!isLogin && location.href !== 'login.html') location.href = 'login.html';

    const data = getData();
    if (!data) addCMSData();
})