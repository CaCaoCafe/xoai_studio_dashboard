import axiosInstance from "../axios";

export type Feedback = {
  id: string;
  order_id: string;
  comment: string;
  created_at: string; // ISO 8601
};

export type FeedbackListResponse = {
  items: Feedback[];
  total: number;
  page: number;
  size: number;
};

export type CreateFeedbackPayload = {
  order_id: string;
  comment: string; // max 2000 chars
};

export async function createFeedback(
  payload: CreateFeedbackPayload
): Promise<Feedback> {
  const res = await axiosInstance.post(`/order-feedbacks/`, payload);
  return res.data;
}
