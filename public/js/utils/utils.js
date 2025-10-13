const setData = (data) => {
    localStorage.setItem('cmsData', JSON.stringify(data));
}

const getData = () => {
    return JSON.parse(localStorage.getItem('cmsData'));
}

export {setData, getData}