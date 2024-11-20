import BaseHelper from "../helpers/BaseHelper";
import {Repo} from "../redux/store";
import axios from "axios";
import {MyAlert} from "../../components/ui/MyAlert";
import Str from "../localization";

export default class Api {
    static baseUrl = 'http://192.168.1.9:1111'

    static async get(url, config) {
        return this.send(url, 'get', null, config)
    }

    static async post(url, data, config) {
        return this.send(url, 'post', data, config)
    }

    static async put(url, data) {
        return this.send(url, 'put', data)
    }

    static async patch(url, data) {
        return this.send(url, 'patch', data)
    }

    static async delete(url, data = null) {
        return this.send(url, 'delete', data)
    }

    static async send(route, method = 'get', body = {}, options = {silent: false}) {
        if (!options.silent) {
            BaseHelper.showLoading()
        }
        try {
            const headers = {}
            const config = {};
            config.method = method.toLocaleLowerCase();
            config.url = this.baseUrl + '/api/v1/' + route;
            config.data = body;
            this.addAuthHeader(headers);
            config.headers = headers;
            const response = await axios.request(config);
            return {headers:response.headers ,data: response?.data, status: response?.status, success: response?.status === 200 || 204};
        } catch (e) {
            if (e.response?.status === 401) {
                Repo.logout()
            }
            if (e.response?.status === 403) {
                MyAlert.error(Str.dontPermission)
            }
            if (e.response?.status === 400) {
                if (e.response.data.errors && e.response.data.errors.length > 0) {
                    e.response.data.errors.map(item => {
                        MyAlert.error(item)
                    })
                } else {
                    MyAlert.error(e?.response.data?.description ?? Str.operationFail)
                }
            }
            if (e.response?.status === 500) {
                MyAlert.error(Str.serverError)
            }
            return new Response({status: e.response?.status, data: e.response?.data, success: false})
        } finally {
            if (!options.silent) {
                BaseHelper.hideLoading();
            }
        }
    }

    static addAuthHeader(headers) {
        const token = Repo.token();
        if (token !== "") {
            headers.Authorization = `Bearer ${token}`
        }
        return headers;
    }
    static async downloadFile(route , name, headers = {}) {
        BaseHelper.showLoading()
        try {
            this.addAuthHeader(headers);
            const response = await axios.get(this.baseUrl + '/api/v1/' + route, {
                headers: headers,
                responseType: "blob",
            });
            if (response.status === 200) {
                const contentDisposition = response.headers['content-disposition'];
                let filename = name;
                if (contentDisposition) {
                    const matches = contentDisposition.match(/filename\*=UTF-8''(.+)|filename="?(.+?)"?;/);
                    if (matches) {
                        filename = decodeURIComponent(matches[1] || matches[2]);
                    }
                }
                const blob = new Blob([response.data], { type: response.data.type });
                const url = window.URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = url;
                link.download = filename;
                link.click();
                window.URL.revokeObjectURL(url);
                return {success: true}
            } else
                return {success: false}
        } catch (e) {
            console.error('Error downloading file:', e);
        }
        finally {
                BaseHelper.hideLoading();
            }
    }
}

class Response {
    constructor(r) {
        this.status = r.status;
        this.data = r.data
    }

    status;
    data;

    get success() {
        return this.status === 200;
    }
}