/**
 * VulgarIA - API Integration for Reading Levels
 * 
 * Example integration code for connecting the frontend reading level system
 * with the backend API
 */

const APIClient = {
  BASE_URL: 'http://localhost:3000',

  /**
   * Update user's reading level on the backend
   * @param {number} userId - User ID
   * @param {string} level - 'beginner', 'intermediate', or 'advanced'
   */
  async updateReadingLevel(userId, level) {
    try {
      const response = await fetch(`${this.BASE_URL}/users/${userId}/reading-level`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.getToken()}`
        },
        body: JSON.stringify({ readingLevel: level })
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      
      // Update localStorage to keep frontend in sync
      localStorage.setItem('vulgariaReadingLevel', level);
      
      return data;
    } catch (error) {
      console.error('Failed to update reading level:', error);
      throw error;
    }
  },

  /**
   * Get user profile including their reading level
   * @param {number} userId - User ID
   */
  async getUserProfile(userId) {
    try {
      const response = await fetch(`${this.BASE_URL}/users/${userId}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${this.getToken()}`
        }
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const user = await response.json();
      
      // Sync with localStorage
      if (user.reading_level) {
        localStorage.setItem('vulgariaReadingLevel', user.reading_level);
      }
      
      return user;
    } catch (error) {
      console.error('Failed to fetch user profile:', error);
      throw error;
    }
  },

  /**
   * Get article with content adapted to user's reading level
   * @param {string} articleId - Article ID
   * @param {number} userId - User ID (optional)
   */
  async getArticleByLevel(articleId, userId = null) {
    try {
      const url = new URL(`${this.BASE_URL}/articles/${articleId}`);
      if (userId) url.searchParams.append('userId', userId);

      const response = await fetch(url.toString(), {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${this.getToken()}`
        }
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error('Failed to fetch article:', error);
      throw error;
    }
  },

  /**
   * Get all articles (basic endpoint)
   */
  async getArticles() {
    try {
      const response = await fetch(`${this.BASE_URL}/articles`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${this.getToken()}`
        }
      });

      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error('Failed to fetch articles:', error);
      throw error;
    }
  },

  /**
   * Helper: Get JWT token from localStorage
   */
  getToken() {
    return localStorage.getItem('vulgariaToken') || '';
  }
};

/**
 * Example usage:
 */

// Example 1: Update user reading level
async function changeReadingLevel(userId, newLevel) {
  try {
    const result = await APIClient.updateReadingLevel(userId, newLevel);
    console.log('Reading level updated:', result);
  } catch (error) {
    console.error('Error:', error);
  }
}

// Example 2: Fetch user profile with reading level
async function loadUserProfile(userId) {
  try {
    const user = await APIClient.getUserProfile(userId);
    console.log('User profile:', user);
    console.log('Reading level:', user.reading_level);
  } catch (error) {
    console.error('Error:', error);
  }
}

// Example 3: Get article with adapted content
async function loadArticleWithLevel(articleId, userId) {
  try {
    const article = await APIClient.getArticleByLevel(articleId, userId);
    console.log('Article:', article);
    console.log('Adapted content:', article.content);
  } catch (error) {
    console.error('Error:', error);
  }
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = APIClient;
}
