import {addCMSData} from "../utils/db.js";
import {getData} from "../utils/utils";

window.addEventListener('load', () => {
    const data = getData()
    if (!data) addCMSData();
})