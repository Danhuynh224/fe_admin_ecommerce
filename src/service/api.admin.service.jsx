import axios from "./axios.admin.customize";

const PostPosts = async (post) => {
  const formData = new FormData();

  formData.append("title", post.title);
  formData.append("summary", post.summary);

  if (post.thumbnailFile) {
    formData.append("thumbnailFile", post.thumbnailFile);
  }
  if (post.hashtags) {
    formData.append("hashtags", post.hashtags);
  }
  formData.append("idSubTopic", post.idSubTopic);
  const API = `/admin/posts`;
  return await axios.post(API, formData);
};

const PostParagraphs = async (postId, paragraph) => {
  const formData = new FormData();
  formData.append("content", paragraph.content);
  formData.append("description", paragraph.description);

  if (paragraph.image) {
    formData.append("imageFile", paragraph.image);
  }

  const API = `/admin/posts/${postId}/paragraphs`;
  return await axios.post(API, formData);
};

const DeletePost = async (id) => {
  const API = `/admin/posts/${id}`;
  return await axios.delete(API, id);
};

const DeleteParagraph = async (postId, paragraphId) => {
  const API = `/admin/posts/${postId}/paragraphs/${paragraphId}`;
  return await axios.delete(API, paragraphId);
};

const GetPost = async (postId) => {
  const API = `/posts/${postId}`;
  return await axios.get(API);
};

const GetPosts = async (page = 0, size = 10) => {
  const API = `/admin/posts?page=${page}&size=${size}`;
  return await axios.get(API);
};

const GetPostsPublic = async (page = 0, size = 10) => {
  const API = `/posts/public?page=${page}&size=${size}`;
  return await axios.get(API);
};

const UpdatePost = async (formData) => {
  const API = `admin/posts`;
  return await axios.put(API, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

const PutPinPost = async (postId) => {
  const API = `/admin/posts/pin/${postId}`;
  return await axios.put(API);
};
const UpdateParagraph = async (postId, formData) => {
  const API = `admin/posts/${postId}/paragraphs`;
  return await axios.put(API, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

const GetAllHashtags = async () => {
  const API = `/hashtags`;
  return await axios.get(API);
};

const GetAllMainTopics = async () => {
  const API = `/main-topics`;
  return await axios.get(API);
};

const GetPostsByTopic = async (topicId, page = 0, size = 10) => {
  try {
    const response = await axios.get(`/posts/topic/${topicId}`, {
      params: { page, size },
    });
    return response;
  } catch (error) {
    console.error("Lỗi khi gọi API GetPostsByTopic:", error);
    throw error;
  }
};

const GetNewestPosts = async (count = 10) => {
  const API = `/posts/newest/${count}`;
  return await axios.get(API);
};

const GetAllSubTopics = async () => {
  const API = `/sub-topics`;
  return await axios.get(API);
};
const ApprovePost = async (postId) => {
  return await axios.put(`/admin/posts/${postId}/approve`);
};

const GetPostStatistics = async () => {
  return await axios.get(`/admin/posts/statistics`);
};
const GetTopicInfo = async (topicId) => {
  const API = `/sub-topics/${topicId}`;
  return await axios.get(API);
};
const GetMainTopicsWithPosts = async () => {
  return await axios.get(`/posts/main-topic-with-posts`);
};
export {
  PostPosts,
  PostParagraphs,
  DeletePost,
  DeleteParagraph,
  GetPost,
  GetPosts,
  GetPostsPublic,
  UpdatePost,
  UpdateParagraph,
  GetAllHashtags,
  GetAllMainTopics,
  GetNewestPosts,
  GetAllSubTopics,
  ApprovePost,
  GetPostStatistics,
  GetTopicInfo,
  GetPostsByTopic,
  GetMainTopicsWithPosts,
  PutPinPost,
};

// Monthly Promotion
const CreateMonthlyPromotion = async (data) => {
  const API = "/admin/monthly-promotions";
  return await axios.post(API, data);
};

const GetAllMonthlyPromotion = async () => {
  const API = "/admin/monthly-promotions";
  return await axios.get(API);
};

const UpdateMonthlyPromotion = async (data) => {
  const API = "/admin/monthly-promotions";
  return await axios.put(API, data);
};

const DeleteMonthlyPromotion = async (id) => {
  const API = `/admin/monthly-promotions/${id}`;
  return await axios.delete(API, id);
};

const DeleteDetailMonthlyPromotion = async (id) => {
  const API = `/admin/monthly-promotions/detail/${id}`;
  return await axios.delete(API, id);
};

const ChangeActiveStatus = async (data) => {
  const API = `/admin/monthly-promotions/active`;
  return await axios.put(API, data);
};
const GetActiveMonthlyPromotion = async () => {
  const API = `/monthly-promotions/active`;
  return await axios.get(API);
};

export {
  CreateMonthlyPromotion,
  GetAllMonthlyPromotion,
  DeleteMonthlyPromotion,
  UpdateMonthlyPromotion,
  DeleteDetailMonthlyPromotion,
  ChangeActiveStatus,
  GetActiveMonthlyPromotion,
};

// Promotion
const CreatePromotion = async (formdata) => {
  const API = "/admin/promotions";

  return await axios.post(API, formdata, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

const GetAllPromotion = async () => {
  const API = `/admin/promotions`;
  return await axios.get(API);
};

const GetPublicPromotions = async () => {
  const API = `/promotions/public`;
  return await axios.get(API); // Không cần gửi token
};

const GetPromotionByType = async (type) => {
  const API = `/promotions/type/${type}`;
  return await axios.get(API);
};

const GetCurrentMonthPromotion = async () => {
  const API = `/promotions/current-month`;
  return await axios.get(API);
};

const GetLastMonthPromotion = async () => {
  const API = `/promotions/last-month`;
  return await axios.get(API);
};

const UpdatePromotion = async (id, formdata) => {
  const API = `/admin/promotions/${id}`;
  return await axios.put(API, formdata, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

const DeletePromotion = async (id) => {
  const API = `/admin/promotions/${id}`;
  return await axios.delete(API, id);
};

export {
  CreatePromotion,
  GetAllPromotion,
  GetPromotionByType,
  GetCurrentMonthPromotion,
  GetLastMonthPromotion,
  UpdatePromotion,
  GetPublicPromotions,
  DeletePromotion,
};

const RegisterUser = async (user) => {
  const API = `/users/register`;
  return await axios.post(API, user);
};
export { RegisterUser };

// account
const GetUserInformation = async () => {
  const API = `/users`;
  return await axios.get(API);
};

const UpdateUserInfo = async (data) => {
  const API = `/users/update-info`;
  return await axios.put(API, data);
};

const AdminUpdateUserInfo = async (data) => {
  const API = `/admin/users/update-info`;
  return await axios.put(API, data);
};

const ChangePassword = async (data) => {
  const API = `/users/change-password`;
  return await axios.put(API, data);
};

const UpdateActive = async (id) => {
  const API = `admin/users/active/${id}`;
  return await axios.put(API, id);
};

const GetAllUsers = async () => {
  const API = `/admin/users`;
  return await axios.get(API);
};

const DeleteUser = async (id) => {
  const API = `/admin/users/${id}`;
  return await axios.delete(API, id);
};

export {
  GetUserInformation,
  UpdateUserInfo,
  ChangePassword,
  GetAllUsers,
  AdminUpdateUserInfo,
  DeleteUser,
  UpdateActive,
};

//Recruitment
const GetJobs = async (page = 0, size = 10) => {
  const API = `/admin/jobs?page=${page}&size=${size}`;
  return await axios.get(API);
};
const PostJob = async (data) => {
  const API = `/admin/jobs`;
  return await axios.post(API, data);
};
const PostJobParagraphs = async (jobId, paragraph) => {
  const formData = new FormData();
  formData.append("content", paragraph.content);
  formData.append("description", paragraph.description);

  if (paragraph.image) {
    formData.append("imageFile", paragraph.image);
  }

  const API = `/admin/jobs/${jobId}/paragraphs`;
  return await axios.post(API, formData);
};

const GetAdminDetailJob = async (id) => {
  const API = `/admin/jobs/${id}`;
  return await axios.get(API);
};

const DeleteJob = async (id) => {
  const API = `/admin/jobs/${id}`;
  return await axios.delete(API, id);
};

const PutJob = async (data) => {
  const API = `/admin/jobs`;
  return await axios.put(API, data);
};
const GetAllPublicJobs = async (page = 0, size = 10) => {
  const API = `/jobs?page=${page}&size=${size}`;
  return await axios.get(API);
};

const GetPublicJob = async (id) => {
  const API = `/jobs/${id}`;
  return await axios.get(API);
};

const PostApplication = async (jobId, formData) => {
  const API = `${jobId}/job_applications`;
  return await axios.post(API, formData);
};

const GetApplication = async (jobId) => {
  const API = `/admin/job_applications/${jobId}`;
  return await axios.get(API);
};

const DeleteApplication = async (applicationId) => {
  const API = `/admin/job_applications/${applicationId}`;
  return await axios.delete(API);
};

const UpdateJobParagraph = async (postId, formData) => {
  const API = `admin/jobs/${postId}/paragraphs`;
  return await axios.put(API, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

const PutBlockJob = async (jobId) => {
  const API = `/admin/jobs/${jobId}/block`;
  return await axios.put(API);
};

const DeleteJobParagraph = async (postId, paragraphId) => {
  const API = `/admin/jobs/${postId}/paragraphs/${paragraphId}`;
  return await axios.delete(API, paragraphId);
};
export {
  GetJobs,
  PostJob,
  PostJobParagraphs,
  GetAdminDetailJob,
  DeleteJob,
  GetAllPublicJobs,
  GetPublicJob,
  PostApplication,
  GetApplication,
  DeleteApplication,
  PutBlockJob,
  PutJob,
  UpdateJobParagraph,
  DeleteJobParagraph,
};
