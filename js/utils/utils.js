const notyf = new Notyf({
    duration: 3000,
    position: {
        x: 'left',
        y: 'top'
    },
    dismissible: false
});

const setData = (data) => {
    localStorage.setItem('cmsData', JSON.stringify(data));
}

const getData = () => {
    return JSON.parse(localStorage.getItem('cmsData'));
}

const showModal = (id) => {
    const modal = document.querySelector(`#${id}`);
    modal.classList.remove('opacity-0', 'pointer-events-none');
}

const hideModal = (id) => {
    const modal = document.querySelector(`#${id}`);
    modal.classList.add('opacity-0', 'pointer-events-none');
}

const  timeAgo = (date) => {
    const seconds = Math.floor((Date.now() - new Date(date)) / 1000);

    const intervals = {
        year: 31536000,   // 365 * 24 * 60 * 60
        month: 2592000,   // 30 * 24 * 60 * 60
        week: 604800,     // 7 * 24 * 60 * 60
        day: 86400,       // 24 * 60 * 60
        hour: 3600,       // 60 * 60
        minute: 60,
        second: 1
    };

    for (let key in intervals) {
        const value = Math.floor(seconds / intervals[key]);
        if (value >= 1) {
            return `${value} ${key}${value > 1 ? "s" : ""} ago`;
        }
    }

    return "just now";
}

const showQuestionModal = (title, callback) => {
    Swal.fire({
        title: title,
        showCancelButton: true,
        cancelButtonText: 'NO',
        showConfirmButton: true,
        confirmButtonText: 'Yes',
        customClass: {
            popup: '!bg-zinc-800',
            title: '!text-xl !text-white',
            confirmButton: '!bg-rose-500 !text-white !px-8 !py-2.5',
            cancelButton: '!bg-transparent !border !border-zinc-200 dark:!border-zinc-700 !text-zinc-900 dark:!text-zinc-100 !px-8 !py-2'
        }
    }).then((result) => {
        if (result.isConfirmed) {
            callback();
        }
    });
}

export {
    setData,
    getData,
    showModal,
    hideModal,
    timeAgo,
    showQuestionModal,
    notyf
}