import axios from 'axios';

// 创建 Axios 实例
const request = axios.create({
    // 基础 URL（拼接在接口路径前）
    baseURL: process.env.REACT_APP_API_BASE_URL || 'https://jsonplaceholder.typicode.com',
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
request.interceptors.response.use(
    (response) => {
        // 只返回响应体（简化组件中使用）
        return response.data;
    },
    (error) => {
        // 统一处理错误（如 401、403、500）
        const status = error.response?.status;
        switch (status) {
            case 401:
                // 未授权：清除 Token，跳转到登录页
                localStorage.removeItem('token');
                window.location.href = '/login';
                break;
            case 403:
                alert('无权限访问');
                break;
            case 500:
                alert('服务器内部错误');
                break;
            default:
                alert('请求失败：' + (error.response?.data?.message || error.message));
        }
        return Promise.reject(error);
    }
);

export default request;