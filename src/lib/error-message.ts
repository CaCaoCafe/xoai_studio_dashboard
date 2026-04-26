const errorMessages: Record<string, string> = {
  "FORBIDDEN": "Bạn không có quyền thực hiện hành động này.",
  "INVALID_CREDENTIALS": "Tài khoản hoặc mật khẩu không chính xác.",
  "TEN_CO_QUAN_EXISTS": "Tên cơ quan đã tồn tại, hãy chọn tên khác.",
  "USER_NOT_FOUND": "Người dùng không tồn tại.",
  "USER_NOT_VERIFIED": "Tài khoản chưa được xác thực.",
  "EMAIL_EXISTS": "Email đã được sử dụng, vui lòng chọn email khác.",
  "PASSWORD_MUST_BE_AT_LEAST_6_CHARACTERS": "Mật khẩu phải có ít nhất 6 ký tự.",
  "PASSWORDS_MUST_NOT_CONTAIN_SPACES": "Mật khẩu không được chứa khoảng trắng.",
  "TEN_QUYEN_HAN_EXISTS": "Tên quyền hạn đã tồn tại, vui lòng chọn tên khác.",
  "NHOM_HO_SO_NOT_FOUND": "Nhóm hồ sơ không tồn tại.",
  "CANNOT_DELETE_DEFAULT_AGENT": "Không thể xóa tác nhân mặc định.",
  "EMAIL_DOMAIN_NOT_ALLOWED": "Tên miền email không hỗ trợ",
  "INTERNAL_SERVER_ERROR": "Có lỗi xảy ra, vui lòng thử lại sau.",
  "GROUP_SHIP_TO_PRODUCT_EXISTS": "Sản phẩm đã có trong danh sách",
};

interface ValidationError {
  loc: any[];
  msg: string;
  type: string;
}

export const getErrorMessage = (error: string | ValidationError[]): string => {
  if (typeof error === "string") {
    if (error.startsWith("value is not a valid email address")) {
      return "Email không hợp lệ.";
    }
    return errorMessages[error] || error;
  }
  
  const errorMsg = error[0].msg;
  if (errorMsg.startsWith("value is not a valid email address")) {
    return "Email không hợp lệ.";
  }
  return errorMessages[errorMsg] || errorMsg;
};

export const getApiErrorMessage = (
  error: unknown,
  fallbackMessage: string = "Có lỗi xảy ra, vui lòng thử lại."
): string => {
  const detail = (error as any)?.response?.data?.detail;
  return getErrorMessage(detail || fallbackMessage);
};

export default errorMessages;
