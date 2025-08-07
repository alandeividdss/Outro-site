// Mock data para o dashboard administrativo

export const mockUsers = [
  {
    id: 1,
    name: "João Silva",
    email: "joao@empresa.com",
    role: "Admin",
    status: "Ativo",
    createdAt: "2024-01-15",
    lastLogin: "2024-07-20"
  },
  {
    id: 2,
    name: "Maria Santos",
    email: "maria@empresa.com",
    role: "Editor",
    status: "Ativo",
    createdAt: "2024-02-10",
    lastLogin: "2024-07-19"
  },
  {
    id: 3,
    name: "Pedro Oliveira",
    email: "pedro@empresa.com",
    role: "Viewer",
    status: "Inativo",
    createdAt: "2024-03-05",
    lastLogin: "2024-07-15"
  },
  {
    id: 4,
    name: "Ana Costa",
    email: "ana@empresa.com",
    role: "Editor",
    status: "Ativo",
    createdAt: "2024-01-20",
    lastLogin: "2024-07-20"
  },
  {
    id: 5,
    name: "Carlos Pereira",
    email: "carlos@empresa.com",
    role: "Admin",
    status: "Ativo",
    createdAt: "2024-04-12",
    lastLogin: "2024-07-18"
  }
];

export const mockStats = {
  totalUsers: 5,
  activeUsers: 4,
  newUsersThisMonth: 2,
  totalSessions: 127,
  avgSessionDuration: "12m 34s",
  bounceRate: "32%"
};

export const mockChartData = {
  userGrowth: [
    { month: "Jan", users: 12 },
    { month: "Fev", users: 19 },
    { month: "Mar", users: 25 },
    { month: "Abr", users: 32 },
    { month: "Mai", users: 45 },
    { month: "Jun", users: 58 },
    { month: "Jul", users: 67 }
  ],
  roleDistribution: [
    { role: "Admin", count: 2, percentage: 40 },
    { role: "Editor", count: 2, percentage: 40 },
    { role: "Viewer", count: 1, percentage: 20 }
  ]
};

export const mockAdmin = {
  email: "admin@dashboard.com",
  password: "admin123",
  name: "Administrador",
  role: "Super Admin"
};

// Funções para simular API calls
export const mockAPI = {
  login: (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email === mockAdmin.email && password === mockAdmin.password) {
          resolve({ user: mockAdmin, token: "mock-jwt-token" });
        } else {
          reject(new Error("Credenciais inválidas"));
        }
      }, 1000);
    });
  },

  getUsers: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockUsers);
      }, 500);
    });
  },

  createUser: (userData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newUser = {
          id: Date.now(),
          ...userData,
          createdAt: new Date().toISOString().split('T')[0],
          lastLogin: "Nunca"
        };
        mockUsers.push(newUser);
        resolve(newUser);
      }, 500);
    });
  },

  updateUser: (id, userData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const userIndex = mockUsers.findIndex(u => u.id === id);
        if (userIndex !== -1) {
          mockUsers[userIndex] = { ...mockUsers[userIndex], ...userData };
          resolve(mockUsers[userIndex]);
        }
      }, 500);
    });
  },

  deleteUser: (id) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const userIndex = mockUsers.findIndex(u => u.id === id);
        if (userIndex !== -1) {
          mockUsers.splice(userIndex, 1);
          resolve(true);
        }
      }, 500);
    });
  },

  getStats: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockStats);
      }, 300);
    });
  },

  getChartData: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockChartData);
      }, 400);
    });
  }
};