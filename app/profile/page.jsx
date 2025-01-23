'use client';
import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Profile from '@components/Profile';

const MyProfile = () => {
    const router = useRouter();
    const { data: session } = useSession();
    
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        const fetchPosts = async () => {
            if (session?.user.id) {
                const response = await fetch(`/api/users/${session.user.id}/posts`);
                const data = await response.json();
                setPosts(data);
            }
        };

        fetchPosts();
    }, [session]);

    const handleEdit = (post) => {
        router.push(`/edit-prompt?id=${post._id}`);
    };

    const handleDelete = async (post) => {
        const response = await fetch(`/api/prompt/${post._id}`, {
            method: 'DELETE',
        });
        if (response.ok) {
            setPosts((prevPosts) => prevPosts.filter((p) => p._id !== post._id));
        }
    };

    return (
        <Profile 
            name="My"
            desc="Welcome to your personalized profile page"
            data={posts}
            handleEdit={handleEdit}
            handleDelete={handleDelete}
        />
    );
};

export default MyProfile;