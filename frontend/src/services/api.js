const API_BASE = "/api";

// Helper for standard HTTP request wrapper
const apiRequest = async (url, options = {}) => {
  try {
    const token = localStorage.getItem("quiz_token");
    const headers = {
      "Content-Type": "application/json",
      ...options.headers
    };
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const response = await fetch(url, {
      ...options,
      headers
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || `API request failed with status: ${response.status}`);
    }

    return result;
  } catch (error) {
    console.error(`API Error on ${url}:`, error.message);
    throw error;
  }
};

// POST login user
export const loginUser = async (email, password) => {
  return apiRequest(`${API_BASE}/auth/login`, {
    method: "POST",
    body: JSON.stringify({ email, password })
  });
};

// POST register user
export const signupUser = async (name, email, password) => {
  return apiRequest(`${API_BASE}/auth/signup`, {
    method: "POST",
    body: JSON.stringify({ name, email, password })
  });
};

// GET user profile
export const getUserProfileAPI = async () => {
  return apiRequest(`${API_BASE}/auth/profile`);
};

// GET all quizzes
export const getQuizzes = async (category = "", difficulty = "") => {
  let url = `${API_BASE}/quiz`;
  const params = [];
  if (category) params.push(`category=${encodeURIComponent(category)}`);
  if (difficulty) params.push(`difficulty=${encodeURIComponent(difficulty)}`);
  if (params.length > 0) url += `?${params.join("&")}`;
  
  return apiRequest(url);
};

// GET single quiz details by ID
export const getQuizById = async (id) => {
  return apiRequest(`${API_BASE}/quiz/${id}`);
};

// POST submit a completed quiz attempt result
export const submitQuiz = async (attemptData) => {
  return apiRequest(`${API_BASE}/result`, {
    method: "POST",
    body: JSON.stringify(attemptData)
  });
};

// GET results history attempts
export const getResults = async (userName = "") => {
  let url = `${API_BASE}/result`;
  if (userName) {
    url += `?userName=${encodeURIComponent(userName)}`;
  }
  return apiRequest(url);
};

// GET dynamic aggregated analytics statistics
export const getAnalytics = async (userName = "") => {
  let url = `${API_BASE}/result/analytics`;
  if (userName) {
    url += `?userName=${encodeURIComponent(userName)}`;
  }
  return apiRequest(url);
};

// GET revision recommendations
export const getRevisionRecommendations = async (userName = "") => {
  let url = `${API_BASE}/result/revision`;
  if (userName) {
    url += `?userName=${encodeURIComponent(userName)}`;
  }
  return apiRequest(url);
};

// GET a specific result attempt by ID
export const getResultById = async (id) => {
  return apiRequest(`${API_BASE}/result/${id}`);
};

// GET ranked competitive leaderboard rankings
export const getLeaderboard = async (quizId = "all") => {
  return apiRequest(`${API_BASE}/result/leaderboard?quizId=${encodeURIComponent(quizId)}`);
};

// POST generate custom quiz via AI generator
export const generateAIQuiz = async (topic, difficulty, count) => {
  return apiRequest(`${API_BASE}/ai/generate`, {
    method: "POST",
    body: JSON.stringify({ topic, difficulty, count })
  });
};

