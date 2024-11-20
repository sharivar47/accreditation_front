import Api from "../service/Api";
import ApiUrls from "../service/ApiUrls";
import {MyAlert} from "../../components/ui/MyAlert";
import Str from "../localization";

class BaseHelper {
    static numberRange(from, length) {
        return Array.from({length}, (_, k) => k + from);
    }
    static toSelectApp(data) {
       return data.map(item => {
            return {label: item.name, value: item.id}
        })
    }
    static hideLoading() {
        document.querySelector('.lds-container').classList.add('hide')
    }
    static showLoading() {
        document.querySelector('.lds-container').classList.remove('hide')
    }
     static isValidIranianNationalCode(value) {

         if (value && value.length > 0) {
             if (!/^\d{10}$/.test(value)) return false;
             const check = parseInt(value[9]);
             let sum = 0;
             for (let i = 0; i < 9; i++) {
                 sum += parseInt(value[i]) * (10 - i);
             }
             let remainder = sum % 11;
             return (remainder < 2 && check === remainder) || (remainder >= 2 && check === 11 - remainder);
         } else {
             return true
         }
     }
     static institute(orgType, name) {
       return orgType + ' ' + name
     }
     static convertPersianToEnglish(str) {
         const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
         const englishDigits = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

         let convertedStr = str;

         for (let i = 0; i < persianDigits.length; i++) {
             const regex = new RegExp(persianDigits[i], 'g');
             convertedStr = convertedStr.replace(regex, englishDigits[i]);
         }

         return convertedStr;
     }
     static async downloadFile(fileName) {
         const result = await Api.get(ApiUrls.getFileInfo(fileName), {
             responseType: 'json',
         })
         if (result.success) {
             const { file, name, filetype } = result.data;
             const byteCharacters = atob(file);
             const byteNumbers = new Array(byteCharacters.length);
             for (let i = 0; i < byteCharacters.length; i++) {
                 byteNumbers[i] = byteCharacters.charCodeAt(i);
             }
             const byteArray = new Uint8Array(byteNumbers);
             const blob = new Blob([byteArray], { type: `image/${filetype}` });
             const url = window.URL.createObjectURL(blob);
             const link = document.createElement('a');
             link.href = url;
             link.setAttribute('download', name);
             document.body.appendChild(link);
             link.click();
             document.body.removeChild(link);
             window.URL.revokeObjectURL(url);
         }
     }
    static async uploadFile(selectedFile) {
        const formData = new FormData();
        formData.append('file', selectedFile);
        const result = await Api.post(ApiUrls.fileUpload(), formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            }
        })
        if (result.success) {
            return {isSuccess: true, guid: result.data}
        }
        MyAlert.error(result?.data?.description ?? Str.operationFail)
        return {isSuccess: false, guid: "", description: result?.data?.description}
    }
    static async deleteFile (fileName){
        const result = await Api.delete(ApiUrls.deleteFile(ApiUrls.query({name: fileName})))
        if (result.success) {
            return {isSuccess: true}
        }
        MyAlert.error(result?.data?.description ?? Str.operationFail)
        return {isSuccess: false}
    }
    static truncateText(text, maxLength) {
        if (text) {
            if (text.length <= maxLength) {
                return text;
            }
            return text.substring(0, maxLength) + '...';
        }
        return text
    }
}
export default BaseHelper