// import mongoose from "mongoose";

// export interface iNote {
//     title: string,
//     description: string,
//     color: string,
//     userMail: string
// }

// const noteSchema = new mongoose.Schema<iNote>({
//     title: {
//         type: String,
//         required: true
//     },
//     description: {
//         type: String,
//         required: true
//     },
//     color: {
//         type: String,
//         required: true
//     },
//     userMail: {
//         type: String,
//         required: true
//     },
// },
//     {
//         timestamps: true

//     })

    
// export default mongoose.models.notes ||  mongoose.model<iNote>("users", noteSchema)


import mongoose from "mongoose";

export interface iNote {
    title: string;
    description: string;
    color: string;
    userMail: string;
}

const noteSchema = new mongoose.Schema<iNote>(
    {
        title: {
            type: String,
            required: true
        },
        description: {
            type: String,
            required: true
        },
        color: {
            type: String,
            required: true
        },
        userMail: {
            type: String,
            required: true
        }
    },
    {
        timestamps: true
    }
);

const notes =
    mongoose.models.notes ||
    mongoose.model<iNote>("notes", noteSchema);

export default notes;
