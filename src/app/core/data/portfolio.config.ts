import { SocialLinks } from '../models/portfolio.models';

/**
 * Portfolio contact and social profile configuration.
 *
 * NOTE: GitHub is verified as https://github.com/salehmohamed99.
 * Email, LinkedIn, and CV download URLs use clearly named placeholders
 * that can be easily updated without modifying component logic.
 */
export const PORTFOLIO_CONFIG: {
  social: SocialLinks;
  metadata: {
    githubUsername: string;
    locationCity: string;
    locationCountry: string;
    timezone: string;
    availabilityStatus: string;
  };
} = {
  social: {
    github: 'https://github.com/salehmohamed99',
    linkedin: 'https://linkedin.com/in/salehmohamed-dev', // Update with verified LinkedIn handle
    email: 'contact@salehmohamed.dev', // Update with preferred contact email
    cvUrl: '/assets/Saleh-Mohamed-Backend-CV.pdf', // Placed in public/assets when ready
  },
  metadata: {
    githubUsername: 'salehmohamed99',
    locationCity: 'Cairo',
    locationCountry: 'Egypt',
    timezone: 'UTC+2 / UTC+3 (Gulf Friendly)',
    availabilityStatus: 'Open for Backend/.NET Roles & Selected Integrations',
  },
};
