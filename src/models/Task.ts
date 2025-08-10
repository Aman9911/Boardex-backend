import mongoose, { Schema, Document, Types } from "mongoose";

export interface ITask extends Document {
  boardId: Types.ObjectId;
  title: string;
  dueDate: Date;
  priority: "Low" | "Medium" | "High";
  status: "To Do" | "In Progress" | "Done";
}

const taskSchema = new Schema<ITask>(
  {
    boardId: { type: Schema.Types.ObjectId,ref: "Board", required: true },
    title: { type: String, required: true },
    dueDate: { type: Date, required: true },
    priority: { type: String, enum: ["Low", "Medium", "High"], required: true },
    status: { type: String, enum: ["To Do", "In Progress", "Done"], required: true },
  },
  {
    timestamps: true, // createdAt & updatedAt automatically
    toJSON: {
      virtuals: true, // adds `id` virtual
      versionKey: false, // removes __v
      transform: (_doc, ret) => {
        if (ret._id) ret.id = String(ret._id);
        delete ret._id; // remove _id from JSON output
      },
    },
  }
);

export const Task = mongoose.model<ITask>("Task", taskSchema);
