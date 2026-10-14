import { SocialLinks } from '../models/portfolio.models';

export const PORTFOLIO_CONFIG: {
  social: SocialLinks;
  metadata: {
    githubUsername: string;
    locationCity: string;
    locationCountry: string;
    timezone: string;
    availabilityStatus: string;
    phone: string;
  };
} = {
  social: {
    github: 'https://github.com/salehmohamed99',
    linkedin: 'https://www.linkedin.com/in/saleh-mohamed-567305220',
    email: 'salehmohamed.official01@gmail.com',
    phone: '01097006369',
    cvUrl: '/assets/Saleh-Mohamed-CV.pdf',
    certificatesUrl: 'https://drive.google.com/drive/folders/1gtORFZ4C65gYT_kYbB8fscnhjoU0uLSV?usp=sharing',
  },
  metadata: {
    githubUsername: 'salehmohamed99',
    locationCity: 'Cairo',
    locationCountry: 'Egypt',
    timezone: 'UTC+2 / UTC+3 (Gulf Friendly)',
    availabilityStatus: 'Open for Backend/.NET Roles & Selected Integrations',
    phone: '01097006369',
  },
};
