import axiosInstance from "../axios";


export type resetPasswordPayload = {
  token: string;
  new_password: string;
  confirm_new_password: string;
};

export type changePasswordPayload = {
  old_password: string;
  new_password: string;
  confirm_new_password: string;
};

export async function sendResetPasswordEmail(email: string) {
  const res = await axiosInstance.post("/nguoi-dung/forgot-password/", {
    email,
  });
  return res.data;
}

export async function resetPassword(payload: resetPasswordPayload) {
  const res = await axiosInstance.post("/nguoi-dung/reset-password/", payload);
  return res.data;
}

export async function changePassword(payload: changePasswordPayload) {
  const res = await axiosInstance.post("/nguoi-dung/change-password/", payload);
  return res.data;
}
