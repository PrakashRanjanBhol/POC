const { findAllPosts, findAllPostsNoFilter } = require('./findallpost');

describe('findAllPosts API Tests', () => {
    // Test 1: Verify API returns posts for a specific user
    test('should fetch posts for userId 1', async () => {
        const posts = await findAllPosts(1);

        // Verify we got an array
        expect(Array.isArray(posts)).toBe(true);

        // Verify we got posts
        expect(posts.length).toBeGreaterThan(0);

        // Verify all posts belong to userId 1
        posts.forEach(post => {
            expect(post.userId).toBe(1);
        });
    });

    // Test 2: Verify the structure of returned post objects
    test('should return posts with correct structure', async () => {
        const posts = await findAllPosts(1);

        // Check the first post has all required fields
        const firstPost = posts[0];
        expect(firstPost).toHaveProperty('userId');
        expect(firstPost).toHaveProperty('id');
        expect(firstPost).toHaveProperty('title');
        expect(firstPost).toHaveProperty('body');

        // Verify data types
        expect(typeof firstPost.userId).toBe('number');
        expect(typeof firstPost.id).toBe('number');
        expect(typeof firstPost.title).toBe('string');
        expect(typeof firstPost.body).toBe('string');
    });

    // Test 3: Verify specific post content
    test('should return expected post content for userId 1', async () => {
        const posts = await findAllPosts(1);

        // Find the post with id 1
        const post1 = posts.find(post => post.id === 1);

        expect(post1).toBeDefined();
        expect(post1.userId).toBe(1);
        expect(post1.title).toBe('sunt aut facere repellat provident occaecati excepturi optio reprehenderit');
        expect(post1.body).toContain('quia et suscipit');
    });

    // Test 4: Test with different userId
    test('should fetch posts for userId 2', async () => {
        const posts = await findAllPosts(2);

        expect(Array.isArray(posts)).toBe(true);
        expect(posts.length).toBeGreaterThan(0);

        // Verify all posts belong to userId 2
        posts.forEach(post => {
            expect(post.userId).toBe(2);
        });
    });

    // Test 5: Test fetching all posts without filter
    test('should fetch all posts without user filter', async () => {
        const posts = await findAllPostsNoFilter();

        expect(Array.isArray(posts)).toBe(true);
        expect(posts.length).toBeGreaterThan(0);

        // Should have posts from multiple users
        const uniqueUserIds = [...new Set(posts.map(post => post.userId))];
        expect(uniqueUserIds.length).toBeGreaterThan(1);
    });

    // Test 6: Verify posts are returned in order
    test('should return posts with sequential IDs for userId 1', async () => {
        const posts = await findAllPosts(1);

        // Get the IDs
        const ids = posts.map(post => post.id);

        // Check if IDs are in ascending order
        for (let i = 1; i < ids.length; i++) {
            expect(ids[i]).toBeGreaterThan(ids[i - 1]);
        }
    });

    // Test 7: Test that each post has non-empty title and body
    test('should return posts with non-empty title and body', async () => {
        const posts = await findAllPosts(1);

        posts.forEach(post => {
            expect(post.title.length).toBeGreaterThan(0);
            expect(post.body.length).toBeGreaterThan(0);
        });
    });

    // Test 8: Test error handling with invalid userId (edge case)
    test('should return empty array for non-existent userId', async () => {
        const posts = await findAllPosts(99999);

        expect(Array.isArray(posts)).toBe(true);
        expect(posts.length).toBe(0);
    });

    // Test 9: Verify the API returns expected number of posts for userId 1
    test('should return exactly 10 posts for userId 1', async () => {
        const posts = await findAllPosts(1);

        // JSONPlaceholder typically returns 10 posts per user
        expect(posts.length).toBe(10);
    });

    // Test 10: Test response time (performance test)
    test('should fetch posts within reasonable time', async () => {
        const startTime = Date.now();
        await findAllPosts(1);
        const endTime = Date.now();

        const responseTime = endTime - startTime;

        // API should respond within 5 seconds
        expect(responseTime).toBeLessThan(5000);
    }, 10000); // Set timeout to 10 seconds for this test
});