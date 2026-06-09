/**
 * Posts Service
 * Handles all API interactions for blog posts
 */

import type Post from '@/interfaces/post'

export interface PostsResponse {
  posts: Post[]
  total: number
  hasMore: boolean
}

export interface FetchPostsParams {
  offset?: number
  limit?: number
}

class PostsService {
  private baseUrl = '/api/posts'

  /**
   * Fetch paginated posts from the API
   * @param params - Query parameters for pagination
   * @returns Promise with posts data
   */
  async fetchPosts(params: FetchPostsParams = {}): Promise<PostsResponse> {
    const { offset = 0, limit = 3 } = params

    const url = new URL(this.baseUrl, window.location.origin)
    url.searchParams.set('offset', String(offset))
    url.searchParams.set('limit', String(limit))

    try {
      const response = await fetch(url.toString())

      if (!response.ok) {
        throw new Error(`Failed to fetch posts: ${response.statusText}`)
      }

      const data: PostsResponse = await response.json()
      return data
    } catch (error) {
      console.error('Error fetching posts:', error)
      throw error
    }
  }
}

// Export a singleton instance
export const postsService = new PostsService()
