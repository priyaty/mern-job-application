import mongoose from "mongoose";
import { EMPLOYEMENT_TYPE, LOCATION_TYPE, SENIORITY_LEVEL } from "../utils/constants.js";

const JobSchema = new mongoose.Schema({
    companyName: String,
    role: String,
    location: {
        type: String,
        default: 'India'
    },
    locationType: {
        type: String,
        enum: Object.values(LOCATION_TYPE),
        default: LOCATION_TYPE.ON_SITE
    },
    employmentType: {
        type: String,
        enum: Object.values(EMPLOYEMENT_TYPE),
        default: EMPLOYEMENT_TYPE.FULL_TIME
    },
    topSkills: {
        type: [String],
        required: true
    },
    seniorityLevel: {
        type: String,
        enum: Object.values(SENIORITY_LEVEL),
        required: true
    },
    salary: {
        type: String,
        required: true
    }
}, { timestamps: true });

JobSchema.index({ companyName: 1 });
JobSchema.index({ role: 1 });
JobSchema.index({ location: 1 });
JobSchema.index({ locationType: 1 });
JobSchema.index({ employmentType: 1 });
JobSchema.index({ topSkills: 1 });
JobSchema.index({ seniorityLevel: 1 });
JobSchema.index({ salary: 1 });

JobSchema.index({
  companyName: "text",
  role: "text",
  location: "text",
  locationType: "text",
  employmentType: "text",
  topSkills: "text",
  seniorityLevel: "text",
  salary: "text",
});

export default mongoose.model('Job', JobSchema)