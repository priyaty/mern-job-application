import { GenericObjectType } from "@/types/generic.types";

const seniorityLevelOptions: GenericObjectType = {
    'lead': 'Lead',
    'senior': 'Senior',
    'middle': 'Middle',
    'junior': 'Junior'
}

const locationTypeOptions: GenericObjectType = {
    'on-site': 'On Site',
    'hybrid': 'Hybrid',
    'remote': 'Remote'
}

const employmentTypeOptions: GenericObjectType = {
    'full-time': 'Full time',
    'part-time': 'Part Time',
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