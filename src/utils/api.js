import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:4001';

const instance = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// 请求拦截器
instance.interceptors.request.use(
  config => {
    return config;
  },
  error => Promise.reject(error)
);

// 响应拦截器
instance.interceptors.response. use(
  response => {
    return response. data;
  },
  error => {
    console.error('API Error:', error);
    if (error.response?.status === 404) {
      return Promise.reject(new Error('资源不存在'));
    }
    if (error.response?.status === 500) {
      return Promise.reject(new Error('服务器错误'));
    }
    return Promise.reject(error);
  }
);

export default instance;

// 文章相关API
export const articleAPI = {
  // 获取文章列表（支持搜索和分页）
  getList: (params = {}) => instance.get('/articles', { params }),
  
  // 获取单篇文章
  getById: (id) => instance.get(`/articles/${id}`),
  
  // 创建文章
  create: (data) => instance.post('/articles', data),
  
  // 更新文章（使用 PATCH 避免覆盖其他字段）
  update:  (id, data) => instance.patch(`/articles/${id}`, data),
  
  // 删除文章
  delete:  (id) => instance.delete(`/articles/${id}`),
};

// 评论相关API
export const commentAPI = {
  // 获取评论列表
  getList: (articleId, params = {}) => 
    instance.get(`/articles/${articleId}/comments`, { params }),
  
  // 发表评论
  create: (articleId, data) => 
    instance.post(`/articles/${articleId}/comments`, data),
  
  // 删除评论
  delete: (articleId, commentId) => 
    instance.delete(`/articles/${articleId}/comments/${commentId}`),
};