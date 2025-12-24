import axios from 'axios';
import {message} from "antd";


const envURL: { [key: string]: string } = {
    "dev": "http://127.0.0.1:8000",
    "pre": "http://127.0.0.1:8001",
    "pro": "http://127.0.0.1:8002",
}


// 创建 Axios 实例
const request = axios.create({
    // 基础 URL（拼接在接口路径前）
    baseURL: envURL[import.meta.env.MODE] || 'http://localhost:8080',
    // 请求超时时间
    timeout: 10000,
    // 统一请求头
    headers: {
        'Content-Type': 'application/json;charset=utf-8'
    }
});

// --------------- 请求拦截器（请求发送前处理）---------------
request.interceptors.request.use(
    (config) => {
        // 示例：添加 Token 到请求头
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        // 请求错误（如网络错误）
        return Promise.reject(error);
    }
);

// --------------- 响应拦截器（响应返回后处理）---------------
request.interceptors.response.use((response) => {
        if (response.data.code !== 200) {
            console.log(111,response.data.message)
            message.error(response.data.message || '操作失败').then()
        }
        return response.data;
    }, (error) => {
        // 网络错误或 HTTP 状态码非 2xx
        const status = error.response?.status;
        let msg = '请求失败';

        switch (status) {
            case 401:
                localStorage.removeItem('token');
                window.location.href = '/login';
                msg = '登录已过期，请重新登录';
                break;
            case 403:
                msg = '无权限访问';
                break;
            case 500:
                msg = '服务器内部错误';
                break;
            default:
                msg = error.response?.data?.message || error.message || '未知错误';
        }

        message.error(msg).then();
        return Promise.reject(error);
    }
);

export default request;