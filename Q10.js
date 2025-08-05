//literal object
let post = {
    postId: 123456789,
    author: "Tadala Chingeni",
    content: 783876,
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