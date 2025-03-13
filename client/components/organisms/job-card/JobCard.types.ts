// NOTE: Please remove 'id' propperty from here

export interface JobCardDataProps {
    id?: string;
    _id?: string;
    // companyLogo: string;
    companyName: string;
    role: string;
    datePosted: string;
    location: string;
    locationType: 'hybrid' | 'on-site' | 'remote';
    employmentType: 'part-time' | 'full-time' | 'freelance' | 'contract';
    topSkills: [string, string?, string?, string?, string?];
    seniorityLevel?: 'senior' | 'junior' | 'lead' | 'middle';
    salary: string;
}

export interface JobCardProps {
    className?: string;
    data: JobCardDataProps;
    index?: number;
    handleJobApply?: () => void;
}