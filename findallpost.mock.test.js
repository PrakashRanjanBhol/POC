const axios = require('axios');
const { findAllPosts, findAllPostsNoFilter } = require('./findallpost');

// Mock axios to avoid real API calls in tests
jest.mock('axios');

describe('findAllPosts API Tests (Mocked)', () => {
    // Sample mock data matching the API response structure
    const mockPostsUser1 = [
        {
            "userId": 1,
            "id": 1,
            "title": "sunt aut facere repellat provident occaecati excepturi optio reprehenderit",
            "body": "quia et suscipit\nsuscipit recusandae consequuntur expedita et cum\nreprehenderit molestiae ut ut quas totam\nnostrum rerum est autem sunt rem eveniet architecto"
        },
        {
            "userId": 1,
            "id": 2,
            "title": "qui est esse",
            "body": "est rerum tempore vitae\nsequi sint nihil reprehenderit dolor beatae ea dolores neque\nfugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis\nqui aperiam non debitis possimus qui neque nisi nulla"
        },
        {
            "userId": 1,
            "id": 3,
            "title": "ea molestias quasi exercitationem repellat qui ipsa sit aut",
            "body": "et iusto sed quo iure\nvoluptatem occaecati omnis eligendi aut ad\nvoluptatem doloribus vel accusantium quis pariatur\nmolestiae porro eius odio et labore et velit aut"
        }
    ];

    const mockPostsUser2 = [
        {
            "userId": 2,
            "id": 11,
            "title": "et ea vero quia laudantium autem",
            "body": "delectus reiciendis molestiae occaecati non minima eveniet qui voluptatibus\naccusamus in eum beatae sit\nvel qui neque voluptates ut commodi qui incidunt\nut animi commodi"
        }
    ];

    const mockAllPosts = [...mockPostsUser1, ...mockPostsUser2];

    beforeEach(() => {
        // Clear all mocks before each test
        jest.clearAllMocks();
    });

    // Test 1: Verify API returns posts for a specific user
    test('should fetch posts for userId 1', async () => {
        axios.get.mockResolvedValue({ data: mockPostsUser1 });

        const posts = await findAllPosts(1);

        // Verify axios was called with correct URL
        expect(axios.get).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/posts?userId=1');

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
        axios.get.mockResolvedValue({ data: mockPostsUser1 });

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
        axios.get.mockResolvedValue({ data: mockPostsUser1 });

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
        axios.get.mockResolvedValue({ data: mockPostsUser2 });

        const posts = await findAllPosts(2);

        expect(axios.get).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/posts?userId=2');
        expect(Array.isArray(posts)).toBe(true);
        expect(posts.length).toBeGreaterThan(0);

        // Verify all posts belong to userId 2
        posts.forEach(post => {
            expect(post.userId).toBe(2);
        });
    });

    // Test 5: Test fetching all posts without filter
    test('should fetch all posts without user filter', async () => {
        axios.get.mockResolvedValue({ data: mockAllPosts });

        const posts = await findAllPostsNoFilter();

        expect(axios.get).toHaveBeenCalledWith('https://jsonplaceholder.typicode.com/posts');
        expect(Array.isArray(posts)).toBe(true);
        expect(posts.length).toBeGreaterThan(0);

        // Should have posts from multiple users
        const uniqueUserIds = [...new Set(posts.map(post => post.userId))];
        expect(uniqueUserIds.length).toBeGreaterThan(1);
    });

    // Test 6: Test that each post has non-empty title and body
    test('should return posts with non-empty title and body', async () => {
        axios.get.mockResolvedValue({ data: mockPostsUser1 });

        const posts = await findAllPosts(1);

        posts.forEach(post => {
            expect(post.title.length).toBeGreaterThan(0);
            expect(post.body.length).toBeGreaterThan(0);
        });
    });

    // Test 7: Test error handling
    test('should handle API errors gracefully', async () => {
        const errorMessage = 'Network Error';
        axios.get.mockRejectedValue(new Error(errorMessage));

        await expect(findAllPosts(1)).rejects.toThrow(`Failed to fetch posts: ${errorMessage}`);
    });

    // Test 8: Test with empty response
    test('should return empty array when no posts found', async () => {
        axios.get.mockResolvedValue({ data: [] });

        const posts = await findAllPosts(99999);

        expect(Array.isArray(posts)).toBe(true);
        expect(posts.length).toBe(0);
    });

    // Test 9: Verify axios is called exactly once
    test('should call API only once per request', async () => {
        axios.get.mockResolvedValue({ data: mockPostsUser1 });

        await findAllPosts(1);

        expect(axios.get).toHaveBeenCalledTimes(1);
    });

    // Test 10: Test multiple sequential calls
    test('should handle multiple sequential API calls', async () => {
        axios.get
            .mockResolvedValueOnce({ data: mockPostsUser1 })
            .mockResolvedValueOnce({ data: mockPostsUser2 });

        const posts1 = await findAllPosts(1);
        const posts2 = await findAllPosts(2);

        expect(posts1[0].userId).toBe(1);
        expect(posts2[0].userId).toBe(2);
        expect(axios.get).toHaveBeenCalledTimes(2);
    });
});