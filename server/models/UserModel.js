import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
    firstName: String,
    email: String,
    password: String,
    lastName: String,
    location: String,
    role: String,
    userType: {
        type: String,
        default: 'user'
    },
    aboutMe: {
        type: String,
        default: ""
    }
}, { timestamps: true });

export default mongoose.model('user', UserSchema)