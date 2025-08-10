import mongoose, { Document } from "mongoose";

export interface IBoard extends Document {
  name: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
  id?: string; // Virtual field type
}

const boardSchema = new mongoose.Schema<IBoard>(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "", trim: true },
  },
  { timestamps: true }
);

// Virtual field for id (not stored in DB)
boardSchema.virtual("id").get(function (this: IBoard) {
  //@ts-ignore
  return this._id.toHexString();
});

// Ensure virtuals are included in JSON and Object outputs
boardSchema.set("toJSON", { virtuals: true });
boardSchema.set("toObject", { virtuals: true });

// Remove `id` from DB indexes
boardSchema.index({}); // no manual index on `id`

const Board = mongoose.model<IBoard>("Board", boardSchema);
export default Board;








// import mongoose from "mongoose";

// const boardSchema = new mongoose.Schema(
//   {
//     name: {
//       type: String,
//       required: true,
//       trim: true,
//     },
//     description: {
//       type: String,
//       default: "",
//       trim: true,
//     },
//   },
//   {
//     timestamps: true, // adds createdAt and updatedAt automatically
//   }
// );

// // Automatically generate an "id" field that mirrors _id
// boardSchema.virtual("id").get(function () {
//   return this._id.toHexString();
// });
// boardSchema.set("toJSON", { virtuals: true });

// const Board = mongoose.model("Board", boardSchema);
// export default Board;
