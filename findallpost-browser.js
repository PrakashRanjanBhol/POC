/**
 * Fetch all posts for a specific user
 * @param {number} userId - The ID of the user
 * @returns {Promise<Array>} Array of post objects
 */
async function findAllPosts(userId) {
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data;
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
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        throw new Error(`Failed to fetch posts: ${error.message}`);
    }
}