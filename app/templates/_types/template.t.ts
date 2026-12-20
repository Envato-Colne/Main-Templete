export interface ProjectInterface {
    id: string;
    slug: string;
    project_name: string,
    category: string;
    languages: ("ar" | "en")[];
    images: string[];
    demo: string;
    tech: string[];
}

export interface ApiProjectsResponse {
    data: ProjectInterface[]
}
