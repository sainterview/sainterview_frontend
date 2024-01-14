// import axios, { AxiosError, AxiosRequestConfig } from "axios";
// import { API_BASE_URL } from "./config";

// // Define a custom type for Axios headers
// type AxiosHeaders = Record<string, string>;

// // Define a custom type for Axios request configuration
// interface CustomAxiosRequestConfig extends AxiosRequestConfig {
//   verified?: boolean;
//   // Add any other custom properties you need
// }

// // Create an instance of Axios
// const api = axios.create({
//   // Set your base URL and other configuration here
//   baseURL: API_BASE_URL
// });

// // Add an interceptor for outgoing requests
// api.interceptors.request.use(
//   (config: any) => {
//     // Check if 'verified' property is set to false and redirect if needed
//     if (config.verified === false) {
//       // Redirect logic here
//       console.log('Redirecting because verified is false');
//       // Example: window.location.href = '/unverified-page';
//     }

//     // Attach the token from local storage to the headers if available
//     const token = localStorage.getItem('jwtToken');
//     if (token) {
//       config.headers = {
//         ...config.headers,
//         Authorization: `Bearer ${token}`,
//       };
//     }

//     return config;
//   },
//   (error: AxiosError) => {
//     return Promise.reject(error);
//   }
// );

// // Add an interceptor for incoming responses
// api.interceptors.response.use(
//   (response) => {
//     // Modify the response as needed
//     return response;
//   },
//   (error: AxiosError) => {
//     // Handle errors here
//     if (error.response?.status === 401) {
//       // Unauthorized error (token invalid or expired)
//       // Redirect to the login page and clear the token
//       console.log('Redirecting to login due to token error');
//       // Example: window.location.href = '/login';
//       localStorage.removeItem('jwtToken');
//     }

//     return Promise.reject(error);
//   }
// );

// export default api;
