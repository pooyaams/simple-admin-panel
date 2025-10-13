import {getData} from "../utils/utils.js";

const usersCount = document.querySelector('#usersCount');
const productsCount = document.querySelector('#productsCount');
const monthlySaleAmount = document.querySelector('#monthlySaleAmount');

window.addEventListener('load', () => {
    const data = getData();

    // show dashboard infos
    usersCount.innerHTML = data.users.length;
    productsCount.innerHTML = data.products.length;
    monthlySaleAmount.innerHTML = `$${data.recentMonthSale}`;
});