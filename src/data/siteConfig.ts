export interface SiteConfig {
  name: string;
  shortBrand: string;
  profession: string;
  tagline: string;
  experienceYears: string;
  location: string;
  phoneDisplay: string;
  phoneRaw: string;
  whatsappNumber: string;
  whatsappDefaultMessage: string;
  education: {
    degree: string;
    year: string;
    institution: string;
    campusLocation: string;
  };
  /**
   * EASY UPDATE:
   * 1. Place your logo file in /public/images/logo.png (or .svg)
   * 2. Set logoUrl: '/images/logo.png'
   * Leave empty string '' to display the clean monogram wordmark.
   */
  logoUrl: string;
  /**
   * EASY UPDATE:
   * 1. Place your personal photo in /public/images/profile.jpg
   * 2. Set profilePhotoUrl: '/images/profile.jpg'
   * Leave empty string '' to display the studio monogram portrait frame.
   */
  profilePhotoUrl: string;
  heroImageUrl: string;
}

export const siteConfig: SiteConfig = {
  name: 'Gopi krishna Anandan',
  shortBrand: 'Gopi krishna',
  profession: 'Freelance CapCut Video Editor',
  tagline:
    'Sharp cuts, rhythmic pacing, and studio-grade visual polish for creators and growing brands — at honest, affordable rates.',
  experienceYears: '1 Year',
  location: 'Salem, Tamil Nadu, India',
  phoneDisplay: '+91 87540 29360',
  phoneRaw: '+918754029360',
  whatsappNumber: '918754029360',
  whatsappDefaultMessage:
    'Hi Gopi krishna, I saw your video editing portfolio and would like to discuss a project.',
  education: {
    degree: 'B.E. Computer Science and Engineering',
    year: 'First-Year Undergraduate',
    institution: 'Knowledge Institute of Technology',
    campusLocation: 'Kakapalayam, Salem',
  },
  logoUrl: '/assets/aistudio/logo_for_web._e3f05d74.jpeg',
  profilePhotoUrl: '/assets/aistudio/WhatsApp_Image_2026-12-03_at_8.54.46_PM_55b6774d.jpeg',
  heroImageUrl: '/src/assets/images/hero_editing_suite_1796310876728.jpg',
};

export function getWhatsAppLink(customMessage?: string): string {
  const message = customMessage ?? siteConfig.whatsappDefaultMessage;
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
