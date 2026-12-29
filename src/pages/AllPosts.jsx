import { useEffect, useState } from 'react'
import { Container, PostCard } from '../components'
import appwriteService from '../appwrite/config'

export function PostList({ activeOnly = false }) {
    const [posts, setPosts] = useState(null)
    const [error, setError] = useState(null)

    useEffect(() => {
        let cancelled = false
        async function loadPosts() {
            try {
                const result = await appwriteService.getPosts(activeOnly ? undefined : [])
                if (!cancelled) setPosts(result.documents)
            } catch (err) {
                if (!cancelled) {
                    setError(err.code === 401 || err.code === 403
                        ? 'Unable to read posts. Check your sign-in and access permissions.'
                        : 'Unable to load posts. Please try again later.')
                }
            }
        }
        const timer = setTimeout(loadPosts, 0)
        return () => {
            clearTimeout(timer)
            cancelled = true
        }
    }, [activeOnly])

    if (error) return <p role="alert">{error}</p>
    if (!posts) return <p role="status">Loading posts...</p>
    if (!posts.length) return <p>No posts found.</p>

    return (
        <div className="w-full py-8">
            <Container>
                <div className="flex flex-wrap">
                    {posts.map(post => (
                        <div key={post.$id} className="p-2 w-1/4">
                            <PostCard {...post} />
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    )
}

export default function AllPosts() {
    return <PostList />
}
