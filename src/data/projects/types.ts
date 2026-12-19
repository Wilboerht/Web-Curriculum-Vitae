export interface ProjectDetail {
  title: string;
  body: string;
}

export interface ProjectLink {
  href: string;
  label: string;
}

export interface Project {
  slug: string;
  id: string;
  name: string;
  date: string;
  owner: string;
  logo?: string;
  link?: ProjectLink;
  links?: ProjectLink[];
  summary: string;
  intro?: string;
  details?: ProjectDetail[];
}

export interface ProjectUi {
  sectionTitle: string;
  backLabel: string;
  personName: string;
  languageLabel: string;
}
