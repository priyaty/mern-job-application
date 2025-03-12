import { GenericObjectType } from "@/types/generic.types";

const seniorityLevelOptions: GenericObjectType = {
    'lead': 'Lead',
    'senior': 'Senior',
    'middle': 'Middle',
    'junior': 'Junior'
}

const locationTypeOptions: GenericObjectType = {
    'remote': 'Remote',
    'hybrid': 'Hybrid',
    'on-site': 'On Site'
}

const employmentTypeOptions: GenericObjectType = {
    'part-time': 'Part Time',
    'full-time': 'Full time',
    'contract': 'Contract',
    'freelance': 'Freelance'
}

const topSkillsOptions: string[] = [
    "React",
    "Nodejs",
    "AngularJs",
    "VueJs",
    "Python",
    "HTML",
    "CSS",
    "Javascript",
    "Typescript",
    "SQL",
  ]

export { seniorityLevelOptions, locationTypeOptions, employmentTypeOptions, topSkillsOptions };