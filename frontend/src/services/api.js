// Centralized API Service for MentorMesh AI & MentorMesh

const API_BASE = '/api';

export const getStoredToken = () => localStorage.getItem('mentormesh_token') || localStorage.getItem('mentormesh_token');

export const setStoredToken = (token) => {
  if (token) {
    localStorage.setItem('mentormesh_token', token);
    localStorage.setItem('mentormesh_token', token);
  } else {
    localStorage.removeItem('mentormesh_token');
    localStorage.removeItem('mentormesh_token');
  }
};

async function apiRequest(endpoint, options = {}) {
  const token = getStoredToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE}${endpoint}`, {
    ...options,
    headers,
  });

  const contentType = response.headers.get('content-type');
  let data = null;
  if (contentType && contentType.includes('application/json')) {
    data = await response.json();
  }

  if (!response.ok) {
    const errorMsg = data?.detail || `Request failed with status ${response.status}`;
    const error = new Error(errorMsg);
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}

export const api = {
  // Authentication & 1-Click Fast Login
  auth: {
    login: (credentials) => apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials)
    }),
    register: (userData) => apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData)
    }),
    demoLogin: (role) => apiRequest(`/auth/demo-login/${role}`, {
      method: 'POST'
    }),
    me: () => apiRequest('/auth/me'),
  },

  // Opportunities Engine
  opportunities: {
    getAll: (params = {}) => {
      const searchParams = new URLSearchParams();
      if (params.q) searchParams.append('q', params.q);
      if (params.opportunity_type && params.opportunity_type !== 'all') searchParams.append('opportunity_type', params.opportunity_type);
      if (params.work_mode && params.work_mode !== 'all') searchParams.append('work_mode', params.work_mode);
      if (params.skill && params.skill !== 'all') searchParams.append('skill', params.skill);
      if (params.status_filter) searchParams.append('status_filter', params.status_filter);
      if (params.page) searchParams.append('page', params.page);
      if (params.limit) searchParams.append('limit', params.limit);
      const queryStr = searchParams.toString() ? `?${searchParams.toString()}` : '';
      return apiRequest(`/opportunities${queryStr}`);
    },
    getById: (id) => apiRequest(`/opportunities/${id}`),
    create: (data) => apiRequest('/opportunities', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
    update: (id, data) => apiRequest(`/opportunities/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    }),
    save: (id) => apiRequest(`/opportunities/${id}/save`, {
      method: 'POST'
    }),
    getSaved: () => apiRequest('/opportunities/saved/all'),
    apply: (id, data) => apiRequest(`/opportunities/${id}/apply`, {
      method: 'POST',
      body: JSON.stringify(data)
    }),
    getMyApplications: () => apiRequest('/opportunities/applications/my'),
    withdrawApplication: (id) => apiRequest(`/opportunities/applications/${id}/withdraw`, {
      method: 'PATCH'
    })
  },

  // Opportunity Graph AI & Matching Engine
  matching: {
    getRecommendations: (limit = 10) => apiRequest(`/matching/opportunities?limit=${limit}`),
    getGraph: () => apiRequest('/matching/graph'),
    analyzeSkillGap: (data) => apiRequest('/matching/skill-gap', {
      method: 'POST',
      body: JSON.stringify(data)
    })
  },

  // Teammate & Co-Founder Finder
  teammates: {
    getProjects: (params = {}) => {
      const searchParams = new URLSearchParams();
      if (params.q) searchParams.append('q', params.q);
      if (params.stage && params.stage !== 'all') searchParams.append('stage', params.stage);
      const queryStr = searchParams.toString() ? `?${searchParams.toString()}` : '';
      return apiRequest(`/teammates/projects${queryStr}`);
    },
    getProject: (id) => apiRequest(`/teammates/projects/${id}`),
    createProject: (data) => apiRequest('/teammates/projects', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
    getProjectRequests: (projectId) => apiRequest(`/teammates/projects/${projectId}/requests`),
    requestJoin: (projectId, data) => apiRequest(`/teammates/projects/${projectId}/join`, {
      method: 'POST',
      body: JSON.stringify(data)
    }),
    updateRequestStatus: (requestId, status) => apiRequest(`/teammates/requests/${requestId}/status?status=${status}`, {
      method: 'PATCH'
    })
  },

  // Learning Roadmaps
  roadmaps: {
    getAll: () => apiRequest('/roadmaps'),
    generate: (data) => apiRequest('/roadmaps/generate', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
    toggleItem: (itemId) => apiRequest(`/roadmaps/items/${itemId}/toggle`, {
      method: 'PATCH'
    }),
    delete: (roadmapId) => apiRequest(`/roadmaps/${roadmapId}`, {
      method: 'DELETE'
    })
  },

  // Idea-to-Startup Validation Lab
  startupLab: {
    getIdeas: () => apiRequest('/startup-lab/ideas'),
    createIdea: (data) => apiRequest('/startup-lab/ideas', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
    getIdea: (id) => apiRequest(`/startup-lab/ideas/${id}`),
    deleteIdea: (id) => apiRequest(`/startup-lab/ideas/${id}`, {
      method: 'DELETE'
    })
  },

  // Proof-of-Skill Portfolio
  portfolio: {
    getMy: () => apiRequest('/portfolio'),
    getUser: (userId) => apiRequest(`/portfolio/user/${userId}`),
    add: (data) => apiRequest('/portfolio', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
    delete: (id) => apiRequest(`/portfolio/${id}`, {
      method: 'DELETE'
    })
  },

  // Recruiter Dashboard
  recruiter: {
    getOpportunities: () => apiRequest('/recruiter/opportunities'),
    getApplicants: (opportunityId) => {
      const q = opportunityId ? `?opportunity_id=${opportunityId}` : '';
      return apiRequest(`/recruiter/applicants${q}`);
    },
    updateApplicantStatus: (appId, data) => apiRequest(`/recruiter/applications/${appId}/status`, {
      method: 'PATCH',
      body: JSON.stringify(data)
    }),
    getAnalytics: () => apiRequest('/recruiter/analytics')
  },

  // College & Placement Dashboard
  college: {
    getAnalytics: () => apiRequest('/college/analytics'),
    getStudents: () => apiRequest('/college/students')
  },

  // Admin & System Moderation
  admin: {
    getStats: () => apiRequest('/admin/stats'),
    getUsers: () => apiRequest('/admin/users'),
    updateUserRole: (userId, newRole) => apiRequest(`/admin/users/${userId}/role?new_role=${newRole}`, {
      method: 'PATCH'
    }),
    resetDemo: () => apiRequest('/admin/reset-demo', {
      method: 'POST'
    })
  },

  // Notifications
  notifications: {
    getAll: () => apiRequest('/notifications'),
    getUnreadCount: () => apiRequest('/notifications/unread-count'),
    markRead: (id) => apiRequest(`/notifications/${id}/read`, {
      method: 'PATCH'
    }),
    markAllRead: () => apiRequest('/notifications/read-all', {
      method: 'POST'
    })
  },

  // Subscriptions & Demo Plan Switching
  subscriptions: {
    getCurrent: () => apiRequest('/subscriptions/current'),
    switchDemo: (tier) => apiRequest(`/subscriptions/switch-demo?tier=${tier}`, {
      method: 'POST'
    })
  },

  // Paid mentorship marketplace
  marketplace: {
    listOfferings: () =>
      apiRequest('/api/marketplace/offerings'),

    createOffering: (data) =>
      apiRequest('/api/marketplace/offerings', {
        method: 'POST',
        body: JSON.stringify(data)
      }),

    createBooking: (offering_id) =>
      apiRequest('/api/marketplace/bookings', {
        method: 'POST',
        body: JSON.stringify({ offering_id })
      }),

    demoPay: (bookingId) =>
      apiRequest(`/api/marketplace/bookings/${bookingId}/demo-pay`, {
        method: 'POST'
      }),

    completeBooking: (bookingId) =>
      apiRequest(`/api/marketplace/bookings/${bookingId}/complete`, {
        method: 'PATCH'
      }),

    myBookings: () =>
      apiRequest('/api/marketplace/my-bookings'),

    mentorEarnings: () =>
      apiRequest('/api/marketplace/mentor-earnings'),

    adminRevenue: () =>
      apiRequest('/api/marketplace/admin-revenue')
  },

  // Preserved AlumniLink & Mentorship Directory
  alumni: {
    getAll: (params = {}) => {
      const searchParams = new URLSearchParams();
      if (params.q) searchParams.append('q', params.q);
      if (params.industry && params.industry !== 'all') searchParams.append('industry', params.industry);
      if (params.skill && params.skill !== 'all') searchParams.append('skill', params.skill);
      if (params.graduation_year) searchParams.append('graduation_year', params.graduation_year);
      if (params.available_only) searchParams.append('available_only', 'true');
      const queryStr = searchParams.toString() ? `?${searchParams.toString()}` : '';
      return apiRequest(`/alumni${queryStr}`);
    },
    getById: (id) => apiRequest(`/alumni/${id}`),
    getFiltersMeta: () => apiRequest('/alumni/filters/meta'),
  },

  recommendations: {
    get: (params = {}) => {
      const searchParams = new URLSearchParams();
      if (params.target_industry) searchParams.append('target_industry', params.target_industry);
      if (params.career_goal) searchParams.append('career_goal', params.career_goal);
      if (params.skills_to_learn) searchParams.append('skills_to_learn', params.skills_to_learn);
      const queryStr = searchParams.toString() ? `?${searchParams.toString()}` : '';
      return apiRequest(`/recommendations${queryStr}`);
    }
  },

  requests: {
    create: (data) => apiRequest('/requests', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
    getStudentRequests: () => apiRequest('/requests/student'),
    getAlumniRequests: () => apiRequest('/requests/alumni'),
    updateStatus: (id, data) => apiRequest(`/requests/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify(data)
    }),
  },

  messages: {
    generate: (data) => apiRequest('/messages/generate', {
      method: 'POST',
      body: JSON.stringify(data)
    })
  },

  users: {
    updateProfile: (data) => apiRequest('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(data)
    }),
    getPublicProfile: (userId) => apiRequest(`/users/profile/${userId}`),
    getStats: () => apiRequest('/users/stats'),
    resetDemo: () => apiRequest('/users/reset-demo', {
      method: 'POST'
    })
  },

  careerChat: {
    sendMessage: (data) => apiRequest('/career-chat/message', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
    getHistory: (sessionId = 'default') => apiRequest(`/career-chat/history?session_id=${sessionId}`),
    clearHistory: (sessionId = 'default') => apiRequest(`/career-chat/clear?session_id=${sessionId}`, {
      method: 'DELETE'
    })
  },

  teamSkills: {
    getProjects: () => apiRequest('/team-skills/projects'),
    getMap: (projectId) => apiRequest(`/team-skills/${projectId}`),
    addMember: (projectId, data) => apiRequest(`/team-skills/${projectId}/members`, {
      method: 'POST',
      body: JSON.stringify(data)
    }),
    removeMember: (projectId, userId) => apiRequest(`/team-skills/${projectId}/members/${userId}`, {
      method: 'DELETE'
    }),
    getCandidates: (projectId) => apiRequest(`/team-skills/${projectId}/candidates`)
  },

  trustSafety: {
    submitReport: (data) => apiRequest('/trust-safety/report', {
      method: 'POST',
      body: JSON.stringify(data)
    }),
    getReports: (statusFilter) => apiRequest(`/trust-safety/reports${statusFilter ? `?status_filter=${statusFilter}` : ''}`),
    resolveReport: (reportId, data) => apiRequest(`/trust-safety/reports/${reportId}`, {
      method: 'PATCH',
      body: JSON.stringify(data)
    }),
    getUserBadge: (userId) => apiRequest(`/trust-safety/user/${userId}/badge`),
    scanContent: (text) => apiRequest('/trust-safety/scan-content', {
      method: 'POST',
      body: JSON.stringify({ text })
    })
  }
};
