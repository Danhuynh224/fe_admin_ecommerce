import axios from "./axios.admin.customize";

const RegisterUser = async (user) => {
  const API = `/users/register`;
  return await axios.post(API, user);
};
const GetUserByRole = async (role) => {
  const API = `/users/by-role/${role}`;
  return await axios.get(API);
};
export { RegisterUser, GetUserByRole };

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
