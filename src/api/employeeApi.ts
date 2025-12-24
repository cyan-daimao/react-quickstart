import request from './request'

/**
 * 获取员工列表
 */
export const listEmployees = () => {
    return request.get('/api/v1/employee/list')
}
