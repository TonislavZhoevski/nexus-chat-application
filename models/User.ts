import mongoose, {Schema, Document, Model} from "mongoose";

// 1. Describe the User Interface for TypeScript

export interface IUser extends Document {
    name: string;
    email: string;
    password: string;
    role: "forwarder" | "carrier"; // roles based on the project
    createdAt: Date;
    updatedAt: Date;
}

// 2. Define Mongoose Schema
const UserSchema: Schema<IUser> = new Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
        },
        role: {
            type: String,
            enum: ["forwarder", "carrier"], // it can be extended
            default: "carrier",
        },
    },
    {timestamps: true} //  Adds createdAt and updatedAt automatically
);

// 3. Avoiding model reloading during hot reload in Next.js
const User: Model<IUser> = 
    mongoose.models.User || mongoose.model<IUser>("User", UserSchema);

export default User;