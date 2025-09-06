export default {
  api_base_url: import.meta.env.VITE_API_URL,
  // api_base_url : "http://130.185.123.171:4000",
  // api_base_url : "https://urman-test.ir",

  logout: "/logout",

  //***api list

  api_user_login: "api/v1/auth/signin",
  api_forget_pass: "api/v1/auth/forget-password",
  api_user_signup: "api/v1/auth/signup",
  api_reset_Password: "api/v1/auth/reset-password",
  api_verify_Email: "api/v1/auth/verify-email",
  api_resend_Verify: "api/v1/auth/resend-verify-email-code",
};
