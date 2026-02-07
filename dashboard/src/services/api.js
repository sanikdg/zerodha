const API_BASE_URL = 'http://localhost:3002';

// Get token from localStorage
const getToken = () => {
  return localStorage.getItem('token');
};

// Get auth headers
const getAuthHeaders = () => {
  const token = getToken();
  return {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` })
  };
};

export const api = {
  // Holdings
  getHoldings: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/user/holdings`, {
        headers: getAuthHeaders()
      });
      
      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          // Token expired or invalid, redirect to login
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = 'http://localhost:3000/login';
          return [];
        }
        throw new Error('Failed to fetch holdings');
      }
      return response.json();
    } catch (error) {
      console.error('Error fetching holdings:', error);
      // Return sample data for demo
      return [
        {
          name: "BHARTIARTL",
          qty: 2,
          avg: 538.05,
          price: 541.15,
          net: "+0.58%",
          day: "+2.99%",
        },
        {
          name: "HDFCBANK",
          qty: 2,
          avg: 1383.4,
          price: 1522.35,
          net: "+10.04%",
          day: "+0.11%",
        },
        {
          name: "HINDUNILVR",
          qty: 1,
          avg: 2335.85,
          price: 2417.4,
          net: "+3.49%",
          day: "+0.21%",
        },
        {
          name: "INFY",
          qty: 1,
          avg: 1350.5,
          price: 1555.45,
          net: "+15.18%",
          day: "-1.60%",
          isLoss: true,
        },
        {
          name: "ITC",
          qty: 5,
          avg: 202.0,
          price: 207.9,
          net: "+2.92%",
          day: "+0.80%",
        },
      ];
    }
  },

  // Positions
  getPositions: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/user/positions`, {
        headers: getAuthHeaders()
      });
      
      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = 'http://localhost:3000/login';
          return [];
        }
        throw new Error('Failed to fetch positions');
      }
      return response.json();
    } catch (error) {
      console.error('Error fetching positions:', error);
      // Return sample data for demo
      return [
        {
          product: "CNC",
          name: "EVEREADY",
          qty: 2,
          avg: 316.27,
          price: 312.35,
          net: "+0.58%",
          day: "-1.24%",
          isLoss: true,
        },
        {
          product: "CNC",
          name: "JUBLFOOD",
          qty: 1,
          avg: 3124.75,
          price: 3082.65,
          net: "+10.04%",
          day: "-1.35%",
          isLoss: true,
        },
      ];
    }
  },

  // Orders
  createOrder: async (orderData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/user/orders`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(orderData),
      });
      
      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = 'http://localhost:3000/login';
          throw new Error('Session expired');
        }
        throw new Error('Failed to create order');
      }
      return response.json();
    } catch (error) {
      console.error('Error creating order:', error);
      throw error;
    }
  },

  // User data
  getUserData: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/user/data`, {
        headers: getAuthHeaders()
      });
      
      if (!response.ok) {
        if (response.status === 401 || response.status === 403) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          window.location.href = 'http://localhost:3000/login';
          return null;
        }
        throw new Error('Failed to fetch user data');
      }
      return response.json();
    } catch (error) {
      console.error('Error fetching user data:', error);
      return null;
    }
  },

  // Summary data
  getSummary: async () => {
    try {
      const holdings = await api.getHoldings();
      const positions = await api.getPositions();
      
      const totalValue = holdings.reduce((sum, holding) => sum + (holding.price * holding.qty), 0);
      const totalInvestment = holdings.reduce((sum, holding) => sum + (holding.avg * holding.qty), 0);
      const totalPnL = totalValue - totalInvestment;
      const totalPnLPercentage = totalInvestment > 0 ? ((totalPnL / totalInvestment) * 100).toFixed(2) : "0";
      
      return {
        totalValue,
        totalInvestment,
        totalPnL,
        totalPnLPercentage: `${totalPnLPercentage}%`,
        holdingsCount: holdings.length,
        positionsCount: positions.length,
      };
    } catch (error) {
      console.error('Error fetching summary:', error);
      return {
        totalValue: 0,
        totalInvestment: 0,
        totalPnL: 0,
        totalPnLPercentage: "0%",
        holdingsCount: 0,
        positionsCount: 0,
      };
    }
  },

  // Logout
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = 'http://localhost:3000/login';
  },
};
