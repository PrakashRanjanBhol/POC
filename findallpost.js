const axios = require('axios');

/**
 * Fetch all posts for a specific user
 * @param {number} userId - The ID of the user
 * @returns {Promise<Array>} Array of post objects
 */
async function findAllPosts(userId) {
    try {
        const response = await axios.get(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
        return response.data;
    } catch (error) {
        throw new Error(`Failed to fetch posts: ${error.message}`);
    }
}

/**
 * Fetch all posts (no filter)
 * @returns {Promise<Array>} Array of all post objects
 */
async function findAllPostsNoFilter() {
    try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
        return response.data;
    } catch (error) {
        throw new Error(`Failed to fetch posts: ${error.message}`);
    }
}

module.exports = { findAllPosts, findAllPostsNoFilter };