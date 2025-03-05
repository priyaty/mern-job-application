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

export default mongoose.model('Job', JobSchema)