const errorMessages: Record<string, string> = {
  "FORBIDDEN": "Bạn không có quyền thực hiện hành động này.",
  "INVALID_CREDENTIALS": "Tài khoản hoặc mật khẩu không chính xác.",
  "TEN_CO_QUAN_EXISTS": "Tên cơ quan đã tồn tại, hãy chọn tên khác.",
  "USER_NOT_FOUND": "Người dùng không tồn tại.",
  "USER_NOT_VERIFIED": "Tài khoản chưa được xác thực.",
  "EMAIL_EXISTS": "Email đã được sử dụng, vui lòng chọn email khác.",
  "PASSWORD_MUST_BE_AT_LEAST_6_CHARACTERS": "Mật khẩu phải có ít nhất 6 ký tự.",
  "TEN_QUYEN_HAN_EXISTS": "Tên quyền hạn đã tồn tại, vui lòng chọn tên khác.",
  "value is not a valid email address: An email address must have an @-sign.":"Email không hợp lệ.",
};

interface ValidationError {
  loc: any[];
  msg: string;
  type: string;
}

export const getErrorMessage = (error: string | ValidationError[]): string => {
  if (typeof error === "string") {
    return errorMessages[error] || error;
  }
  return errorMessages[error[0].msg] || error[0].msg;
};

export default errorMessages;
