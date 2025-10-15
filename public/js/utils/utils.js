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

export {
    setData,
    getData,
    showModal,
    hideModal,
    timeAgo
}