import {addCMSData} from "../utils/db.js";
import {getData} from "../utils/utils.js";

window.addEventListener('load', () => {
    const data = getData()
    if (!data) addCMSData();
})