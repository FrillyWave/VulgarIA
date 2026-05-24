// Reading Level Management System
const VulgariaReadingLevel = {
  LEVELS: {
    beginner: {
      name: 'Débutant',
      description: 'Langage simple et accessible',
      icon: 'ti ti-graduated-cap'
    },
    intermediate: {
      name: 'Intermédiaire',
      description: 'Équilibre entre clarté et détails',
      icon: 'ti ti-book'
    },
    advanced: {
      name: 'Avancé',
      description: 'Contenu complet et technique',
      icon: 'ti ti-certificate'
    }
  },

  // Get current reading level from localStorage
  getCurrentLevel() {
    return localStorage.getItem('vulgariaReadingLevel') || 'intermediate';
  },

  // Set reading level
  setLevel(level) {
    if (!this.LEVELS[level]) {
      console.warn('Invalid reading level:', level);
      return false;
    }
    localStorage.setItem('vulgariaReadingLevel', level);
    return true;
  },

  // Get content adapted to current reading level
  getAdaptedContent(article) {
    const level = this.getCurrentLevel();

    if (!article) return '';

    switch (level) {
      case 'beginner':
        // Use simplified content if available
        return article.simplified_content || article.original_content || '';
      
      case 'intermediate':
        // Use simplified content as intermediate level
        return article.simplified_content || article.original_content || '';
      
      case 'advanced':
        // Use original content
        return article.original_content || article.simplified_content || '';
      
      default:
        return article.original_content || article.simplified_content || '';
    }
  },

  // Get content type indicator
  getContentType(article) {
    const level = this.getCurrentLevel();
    
    if (level === 'beginner' && article.simplified_content) {
      return 'simplified';
    } else if (level === 'advanced') {
      return 'original';
    }
    return 'standard';
  },

  // Process article for display
  processArticle(article) {
    return {
      ...article,
      adaptedContent: this.getAdaptedContent(article),
      contentType: this.getContentType(article),
      readingLevel: this.getCurrentLevel()
    };
  },

  // Get all articles with adapted content
  processArticles(articles) {
    return articles.map(article => this.processArticle(article));
  },

  // Get a badge/indicator for the reading level
  getLevelBadge() {
    const level = this.getCurrentLevel();
    const levelInfo = this.LEVELS[level];
    return {
      level,
      name: levelInfo.name,
      description: levelInfo.description,
      icon: levelInfo.icon
    };
  },

  // Notify listeners when level changes
  subscribe(callback) {
    // Store callback in a list for potential future use
    if (!window.vulgariaLevelListeners) {
      window.vulgariaLevelListeners = [];
    }
    window.vulgariaLevelListeners.push(callback);
  },

  // Emit level change event
  notifyListeners() {
    if (window.vulgariaLevelListeners) {
      window.vulgariaLevelListeners.forEach(callback => {
        try {
          callback(this.getCurrentLevel());
        } catch (e) {
          console.error('Error in level listener:', e);
        }
      });
    }
  }
};

// Export for use in modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = VulgariaReadingLevel;
}
