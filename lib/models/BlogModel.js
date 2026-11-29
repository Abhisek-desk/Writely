import mongoose from "mongoose";

const Schema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    author: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: true
    },
    authorImg: {
        type: String,
        required: false,
        default: "/author_img.png",
    },
    date: {
        type: Date,
        default: Date.now
    },
    demoId: {
        type: Number,
        unique: true,
        sparse: true
    }
});

const BlogModel = mongoose.models.BlogModel || mongoose.model("BlogModel", Schema);

export default BlogModel;