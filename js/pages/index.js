import {getData, hideModal, showModal, timeAgo} from "../utils/utils.js";

const usersCount = document.querySelector('#usersCount');
const productsCount = document.querySelector('#productsCount');
const monthlySaleAmount = document.querySelector('#monthlySaleAmount');
const lastUsersContainer = document.querySelector('#lastUsersContainer');
const lastSalesContainer = document.querySelector('#lastSalesContainer');
const notificationBell = document.querySelector('#notificationBell');
const notificationModalXBtn = document.querySelector('#notificationModalXBtn');
const notificationsContainer = document.querySelector('#notificationsContainer');
const readAllNotifications = document.querySelector('#readAllNotifications');

window.addEventListener('load', () => {
    const data = getData();

    // show dashboard infos
    usersCount.innerHTML = data.users.length;
    productsCount.innerHTML = data.products.length;
    monthlySaleAmount.innerHTML = `$${data.recentMonthSale}`;

    // show last users
    const lastUsers = data.users.reverse().slice(0, 10);
    lastUsers.forEach((user, index) => {
        lastUsersContainer.insertAdjacentHTML("beforeend",
            `
                <tr class=" rounded-xl hover:shadow-md transition-shadow">
                    <td class="px-4 py-3 font-medium text-zinc-500 dark:text-zinc-400">${index+1}</td>
                    <td class="px-4 py-3 text-zinc-900 dark:text-zinc-100">${user.fullName}</td>
                    <td class="px-4 py-3 text-zinc-600 dark:text-zinc-300 truncate">${user.email}</td>
                    <td class="px-4 py-3 font-medium ${user.role === 'admin' ? 'text-emerald-500': 'text-indigo-400'}">${user.role.toUpperCase()}</td>
                    <td class="px-4 py-3 text-zinc-500 dark:text-zinc-400 text-sm">${user.createdAt}</td>
                </tr>
            `
        )
    });

    // show last sales
    const lastSales = data.orders;
    lastSales.forEach((sale, index) => {
        lastSalesContainer.insertAdjacentHTML("beforeend",
            `
                <tr class=" rounded-xl hover:shadow-md transition-shadow">
                    <td class="px-4 py-3 font-medium text-zinc-500 dark:text-zinc-400">${index+1}</td>
                    <td class="px-4 py-3 text-zinc-900 dark:text-zinc-100">${sale.productName}</td>
                    <td class="px-4 py-3 text-zinc-600 dark:text-zinc-300 truncate">${sale.buyerName}</td>
                    <td class="px-4 py-3 text-emerald-500 font-medium">$${sale.amount}</td>
                    <td class="px-4 py-3 text-zinc-500 dark:text-zinc-400 text-sm">${sale.date}</td>
                </tr>
            `
        );
    });

    // notification
    const notifications = data.notifications;
    const isActiveNotification = notifications.some((notification) => !notification.isRead);
    if (isActiveNotification) {
        notificationBell.querySelector('span').classList.remove('hidden');
        notificationBell.addEventListener('click', () => {
            showNotifications(notifications, notificationsContainer);
            showModal('notificationsModal');
        });
    }

    // close notification modal
    notificationModalXBtn.addEventListener('click', () => {
        hideModal('notificationsModal');
    });

    // read notification
    notificationsContainer.addEventListener('click', (event) => {
        const readBtn = event.target.closest('.notificationReadBtn');
        if (!readBtn) return;

        const id = readBtn.dataset.id;

        const notificationIndex = notifications.findIndex((notification) => notification.id === id);

        notifications[notificationIndex].isRead = true;

        showNotifications(notifications, notificationsContainer);

    });

    // read all notification
    readAllNotifications.addEventListener('click', () => {
        notifications.forEach(notification => notification.isRead = true);
        showNotifications(notifications, notificationsContainer);
    });
});

const showNotifications = (notifications, container) => {

    container.innerHTML = '';

    notifications = notifications.filter((notification) => !notification.isRead);

    if (notifications.length) {
        notifications.forEach((notification) => {
            container.insertAdjacentHTML("beforeend",
                `
                <li class="flex items-start gap-3 py-3">
                    <svg data-id="${notification.id}" class="notificationReadBtn shrink-0 size-5 text-zinc-900 dark:text-zinc-100 cursor-pointer hover:text-green-500"><use href="#eye"></use></svg>
                    <p class="flex-1 text-sm text-zinc-600 dark:text-zinc-400">${notification.message}</p>
                    <span class="shrink-0 text-rose-500 text-xs whitespace-nowrap">${timeAgo(notification.createdAt)}</span>
                </li>
            `
            );
        });
    }else {
        container.insertAdjacentHTML("beforeend",
            `
                <li class="flex items-start justify-center gap-3 py-15">
                    <p class="text-sm text-rose-500">There is no notifications.</p>
                </li>
            `
        );
    }
}