import { SocialLinks } from '../models/portfolio.models';

export const PORTFOLIO_CONFIG: {
  social: SocialLinks;
  metadata: {
    githubUsername: string;
    locationCity: string;
    locationCountry: string;
    availabilityStatus: string;
  };
} = {
  social: {
    github: 'https://github.com/salehmohamed99',
    linkedin: 'https://linkedin.com/in/saleh-mohamed-567305220',
    email: 'salehmohamed.official01@gmail.com',
    cvUrl: 'files/Saleh_Mohamed_Abdelgaber_Master_CV.pdf',
    cvFilename: 'Saleh_Mohamed_Abdelgaber_Master_CV.pdf',
    // Set certificatesUrl once the certificate link is verified.
  },
  metadata: {
    githubUsername: 'salehmohamed99',
    locationCity: 'Qena',
    locationCountry: 'Egypt',
    availabilityStatus: 'Available for .NET Backend, AI & Automation Roles',
  },
};
