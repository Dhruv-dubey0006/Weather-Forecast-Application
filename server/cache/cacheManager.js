import NodeCache from 'node-cache';

const cacheTTL = parseInt(process.env.CACHE_TTL, 10) || 600; // 10 minutes default

const cache = new NodeCache({ stdTTL: cacheTTL, checkperiod: 120 });

class CacheManager {
  /**
   * Get value from cache
   * @param {string} key - Cache key
   * @returns {any} Cached value or undefined
   */
  static get(key) {
    return cache.get(key);
  }

  /**
   * Set value in cache
   * @param {string} key - Cache key
   * @param {any} value - Value to cache
   * @param {number} ttl - Time to live in seconds (optional)
   * @returns {boolean} Success status
   */
  static set(key, value, ttl = cacheTTL) {
    return cache.set(key, value, ttl);
  }

  /**
   * Delete value from cache
   * @param {string} key - Cache key
   * @returns {number} Number of deleted keys
   */
  static delete(key) {
    return cache.del(key);
  }

  /**
   * Clear entire cache
   * @returns {void}
   */
  static clear() {
    cache.flushAll();
  }

  /**
   * Check if key exists in cache
   * @param {string} key - Cache key
   * @returns {boolean} True if exists
   */
  static has(key) {
    return cache.has(key);
  }

  /**
   * Get all cache keys
   * @returns {string[]} Array of all cache keys
   */
  static getKeys() {
    return cache.keys();
  }

  /**
   * Get cache statistics
   * @returns {object} Cache stats
   */
  static getStats() {
    return cache.getStats();
  }

  /**
   * Create cache key from parameters
   * @param {string} prefix - Cache key prefix
   * @param {...any} params - Parameters to create key from
   * @returns {string} Generated cache key
   */
  static createKey(prefix, ...params) {
    return `${prefix}:${params.join(':')}`;
  }
}

export default CacheManager;
