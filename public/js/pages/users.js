import {getData, hideModal, notyf, setData, showModal, showQuestionModal} from "../utils/utils.js";

window.addEventListener('load', () => {
    const newUserModalBtn = document.querySelector('#newUserModalBtn');
    const newUserModalXBtn = document.querySelector('#newUserModalXBtn');
    const newUserModalError = document.querySelector('#newUserModalError');
    const newUserSubmitBtn = document.querySelector('#newUserSubmitBtn');
    const newUserForm = document.querySelector('#newUserForm');
    const usersTable = document.querySelector('#usersTable');
    const editUserModalXBtn = document.querySelector('#editUserModalXBtn');
    const editUserModalError = document.querySelector('#editUserModalError');
    const editFullName = document.querySelector('#editFullName');
    const editUsername = document.querySelector('#editUsername');
    const editEmail = document.querySelector('#editEmail');
    const editPassword = document.querySelector('#editPassword');
    const editRole = document.querySelector('#editRole');
    const editUserSubmitBtn = document.querySelector('#editUserSubmitBtn');
    const filters = document.querySelectorAll('.filter');
    const showMoreUsers = document.querySelector('#showMoreUsers');

    let data = getData();
    let showingUsers = data.users;
    let page = 1;
    let limit = 10;

    // show 10 users Default
    setTimeout(() => {
        showUsers([...showingUsers].reverse(), page, limit);

        if (showingUsers.length > limit) {
            showMoreUsers.classList.remove('hidden');
        }
    }, 1000);

    // new user
    newUserModalBtn.addEventListener('click', () => {
        showModal('newUserModal');
    });
    newUserModalXBtn.addEventListener('click', () => {
        newUserForm.reset();
        hideModal('newUserModal');
    });
    newUserSubmitBtn.addEventListener('click', () => {
        const fullName = document.querySelector('#fullName').value.trim();
        const username = document.querySelector('#username').value.trim();
        const email = document.querySelector('#email').value.trim();
        const password = document.querySelector('#password').value.trim();
        const role = document.querySelector('#role').value;

        if (fullName !== "" && username !== "" && email !== "" && password !== "" && role !== "0") {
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
                        role
                    }

                    data.users.push(newUser);
                    setData(data);
                    showingUsers = data.users;
                    showingUsers = handleFilters([...data.users].reverse());
                    showUsers(showingUsers, page, limit);
                    hideModal('newUserModal');
                    notyf.success('User added successfully.');
                    newUserModalError.innerHTML = '';
                } else {
                    newUserModalError.innerHTML = 'Username or Email already exists.';
                }

            } else {
                newUserModalError.innerHTML = 'Username must be less then 15 characters.';
            }
        } else {
            newUserModalError.innerHTML = 'please fill all fields.';
        }
    });

    // delete user
    usersTable.addEventListener('click', (event) => {
        const deleteBtn = event.target.closest('.userDelete');
        if (!deleteBtn) return;

        showQuestionModal('Delete user?', () => {
            const id = deleteBtn.dataset.id;
            const userIndex = showingUsers.findIndex(user => user.id === id);

            data.users.splice(userIndex, 1);
            setData(data);
            showingUsers = data.users;
            showingUsers = handleFilters([...data.users].reverse());
            showUsers(showingUsers, page, limit);
        });
    });

    // edit user
    usersTable.addEventListener('click', (event) => {
        const editBtn = event.target.closest('.userEdit');
        if (!editBtn) return;

        const id = editBtn.dataset.id;
        const userIndex = showingUsers.findIndex(user => user.id === id);

        editFullName.value = showingUsers[userIndex].fullName;
        editUsername.value = showingUsers[userIndex].username;
        editEmail.value = showingUsers[userIndex].email;
        editPassword.value = showingUsers[userIndex].password;
        editRole.value = showingUsers[userIndex].role;

        showModal('editUserModal');

        // submit edited info
        editUserSubmitBtn.addEventListener('click', () => {
            const fullName = editFullName.value.trim();
            const username = editUsername.value.trim();
            const email = editEmail.value.trim();
            const password = editPassword.value.trim();
            const role = editRole.value;

            if (fullName !== "" && username !== "" && email !== "" && password !== "" && role !== "0") {
                if (username.length < 15) {
                    const isDuplicate = data.users.some((user) => (user.email === email || user.username === username) && user.id !== id);

                    if (!isDuplicate) {

                        showingUsers[userIndex].fullName = fullName;
                        showingUsers[userIndex].username = username;
                        showingUsers[userIndex].email = email;
                        showingUsers[userIndex].password = password;
                        showingUsers[userIndex].role = role;

                        setData(data);
                        showingUsers = handleFilters([...data.users].reverse());
                        showUsers(showingUsers, page, limit);
                        hideModal('editUserModal');
                        notyf.success('User edited successfully.');
                        editUserModalError.innerHTML = '';
                    } else {
                        editUserModalError.innerHTML = 'Username or Email already exists.';
                    }

                } else {
                    editUserModalError.innerHTML = 'Username must be less then 15 characters.';
                }
            } else {
                editUserModalError.innerHTML = 'please fill all fields.';
            }
        })
    });
    editUserModalXBtn.addEventListener('click', () => {
        newUserForm.reset();
        hideModal('editUserModal');
    });

    // filters
    filters.forEach((filter) => {
        filter.addEventListener('input', () => {
            page = 1;
            showingUsers = handleFilters([...data.users].reverse());
            showUsers(showingUsers, page, limit);
        });
    });

    // show more users
    showMoreUsers.addEventListener('click', () => {
        page++;
        showingUsers = handleFilters([...data.users].reverse());
        showUsers(showingUsers, page, limit);
    });
});

const showUsers = (users, page, limit, append = false) => {
    const usersContainer = document.querySelector('#usersContainer');
    const usersNotFound = document.querySelector('#usersNotFound');
    const showMoreUsers = document.querySelector('#showMoreUsers');

    if (users.length > page * limit) {
        showMoreUsers.classList.remove('hidden');
    }else {
        showMoreUsers.classList.add('hidden');
    }

    if (!append) usersContainer.innerHTML = "";

    const stopIndex = page * limit;

    if (users.length) {
        usersNotFound.classList.add('hidden');

        users.slice(0, stopIndex).forEach((user, index) => {
            usersContainer.insertAdjacentHTML('beforeend',
                `
                    <tr class="bg-white dark:bg-zinc-800 hover:shadow-md transition-shadow rounded-xl myShadow">
                        <td class="px-4 py-3 text-zinc-500 dark:text-zinc-400">${index+1}</td>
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

const handleFilters = (users) => {
    const usernameFilter = document.querySelector('#usernameFilter').value.trim().toLowerCase();
    const roleFilter = document.querySelector('#roleFilter').value;

    return users.filter(user =>
        (user.fullName.toLowerCase().includes(usernameFilter)
            || user.username.toLowerCase().includes(usernameFilter)
            || user.email.toLowerCase().includes(usernameFilter)) &&
        (roleFilter === "0" || user.role === roleFilter)
    );
}