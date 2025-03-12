import { GenericObjectType } from "@/types/generic.types";

const seniorityLevel: GenericObjectType = {
    'lead': 'Lead',
    'senior': 'Senior',
    'middle': 'Middle',
    'junior': 'Junior'
}

const locationType: GenericObjectType = {
    'remote': 'Remote',
    'hybrid': 'Hybrid',
    'on-site': 'On Site'
}

const employmentType: GenericObjectType = {
    'part-time': 'Part Time',
    'full-time': 'Full time',
    'contract': 'Contract',
    'freelance': 'Freelance'
}

export { seniorityLevel, locationType, employmentType };