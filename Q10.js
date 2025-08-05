//literal object
let post = {
    postId: 123456789,
    author: "Tadala Chingeni",
    content: 97439879,
    engangements: {
        likes:100,
        loves:150 ,
        Haha: 300,

    },
    comments: [
        {
            user:8217 ,
            comment:878 ,
            timestamp : new Date(),
        }

    ],
    privacy: "public" ,
    createdAt: new Date(),
    updatedAt: new Date(),
    tags: ["Alice Wawukali", "James Wantali"," Peter Woyera"]


    
}

//class object
class Post {
    constructor(postId, author, content, engagements, comments, privacy) {
        this.postId = postId;
        this.author = author;
        this.content = content;
        this.engagements = engagements;
        this.comments = comments;
        this.privacy = privacy;
        this.createdAt = new Date();
        this.updatedAt = new Date();
    }
}

//function constructor
function Post(postId, author, content, engagements, comments, privacy) {
    this.postId = postId;
    this.author = author;
    this.content = content;
    this.engagements = engagements;
    this.comments = comments;
    this.privacy = privacy;
    this.createdAt = new Date();
    this.updatedAt = new Date();
}

// Add a new comment
post.comments.push({
    user: 123456,
    comment: "Great post!",
    timestamp: new Date()
});

//Increment the likes by 1
post.engagements.likes += 1;

//Delete one tag
post.tags.pop(); // Removes the last tag from the tags array