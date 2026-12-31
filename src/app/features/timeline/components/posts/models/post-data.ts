
export interface PostData {
    _id: string;
    body: string;
    image: string;
    privacy: string;
    user: User;
    sharedPost: null;
    likes: any[];
    isLiked?: boolean;
    createdAt: string;
    commentsCount: number;
    sharesCount: number;
    likesCount: number;
    isShare: boolean;
    id: string;
    bookmarked: boolean;
}


export interface User {
    _id: string;
    name: string;
    username: string;
    photo: string;
}