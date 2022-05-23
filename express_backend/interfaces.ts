export interface User {
    id: String;
    passwort: String;
    firstName: String;
    lastName: String;
    email: String;
    birthDate: String;
}

export interface Post {
    id: String;
    title: String;
    text: String;
    userId: String;
    tags: String[];
}

export interface Comment {
    id: String;
    title: String;
    text: String;
    postId: String;
    userId: String;
    upVoteUserIds: String[];
    downVoteUserIds: String[];
}