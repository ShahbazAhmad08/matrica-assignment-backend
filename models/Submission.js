import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema(
  {
    full_name: String,
    email: String,
    mobile: String,
    company: String,
    role: String,
    address: String,
    city: String,
    state: String,
    pin_code: String,
    date_of_submission: String,
    remarks: String,
    pdfUrl: String,
  },
  { timestamps: true }
);

export default mongoose.model("Submission", submissionSchema);
