import { useSelector } from 'react-redux'
import { Container } from '../components'
import { PostList } from './AllPosts'

function Home() {
    const signedIn = useSelector(state => state.auth.status)

    if (!signedIn) {
        return (
            <div className="w-full py-8 mt-4 text-center">
                <Container>
                    <h1 className="text-2xl font-bold hover:text-gray-500">
                        Login to read posts
                    </h1>
                </Container>
            </div>
        )
    }

    return <PostList activeOnly />
}

export default Home
