import {getData} from "../utils/utils.js";

window.addEventListener('load', () => {
    const data = getData();
    const users = data.users;

    showUsers(users, 1, 10);
});

const showUsers = (users, page, limit, append=false) => {
    const usersContainer = document.querySelector('#usersContainer');
    const usersNotFound = document.querySelector('#usersNotFound');

    if (!append) usersContainer.innerHTML = "";

    const stopIndex = page * limit;
    const startIndex = stopIndex - limit;
    let rowCount = startIndex;


    if (users.length) {
        usersNotFound.classList.add('hidden');

        users.slice(startIndex, stopIndex).forEach((user) => {
            usersContainer.insertAdjacentHTML('beforeend',
                `
                    <tr class="bg-white dark:bg-zinc-800 hover:shadow-md transition-shadow rounded-xl myShadow">
                        <td class="px-4 py-3 text-zinc-500 dark:text-zinc-400">${++rowCount}</td>
                        <td class="px-4 py-3 font-medium text-zinc-900 dark:text-zinc-100">${user.fullName}</td>
                        <td class="px-4 py-3 font-medium text-zinc-900 dark:text-zinc-100">${user.username}</td>
                        <td class="px-4 py-3 text-zinc-600 dark:text-zinc-300">${user.email}</td>
                        <td class="px-4 py-3">
                            <span class="px-2 py-1 text-xs rounded-md ${user.role === 'user' ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300' : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-800/40 dark:text-emerald-300'}  ">${user.role.toUpperCase()}</span>
                        </td>
                        <td class="px-4 py-3 text-zinc-500 dark:text-zinc-400 text-sm">${user.createdAt}</td>
                        <td class="px-4 py-3 flex items-center justify-center gap-x-3">
                            <button data-id="${user.id}" class="userEdit p-2 rounded-md bg-blue-100 text-blue-600 hover:bg-blue-200 dark:bg-blue-900/40 dark:text-blue-300 dark:hover:bg-blue-800/60 transition cursor-pointer">
                                <svg class="size-5">
                                    <use href="#edit"></use>
                                </svg>
                            </button>
                            <button data-id="${user.id}" class="userDelete p-2 rounded-md bg-rose-100 text-rose-600 hover:bg-rose-200 dark:bg-rose-900/40 dark:text-rose-300 dark:hover:bg-rose-800/60 transition cursor-pointer">
                                <svg class="size-5">
                                    <use href="#x-mark"></use>
                                </svg>
                            </button>
                        </td>
                    </tr>
                `
            );
        });
    } else {
        usersNotFound.classList.remove('hidden');
    }
}