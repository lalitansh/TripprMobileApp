import axios from 'axios';
import {Alert} from 'react-native';
import { activeBaseURL } from '../constants/apiConstant';

const handleRequest = async (method, url, data = {}, config = {}) => {
  try {
    console.log('URL: ', url + '\nMethod: ' + method + '\nconfig: ', data);
    const response = await axios({
      method,
      url,
      data,
      ...config,
    });
    console.log('response::::', response);
    return response;
  } catch (error) {
    console.error(`API ${method.toUpperCase()} error:`, error);
    console.log('Error::', error);
    // Alert.alert('Error', 'Failed to submit the request. Please try again.');
    throw error; // rethrow for optional error handling by caller
  }
};

const axiosCall = {
  get: (url, config = {}) => handleRequest('get', url, {}, config),
  post: (url, data, config = {}) => handleRequest('post', url, data, config),
  put: (url, data, config = {}) => handleRequest('put', url, data, config),
  delete: (url, config = {}) => handleRequest('delete', url, {}, config),
};

export default axiosCall;
