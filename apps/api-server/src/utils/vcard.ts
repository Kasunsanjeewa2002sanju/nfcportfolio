export interface VCardData {
  fullName: string;
  roleTitle?: string;
  company?: string;
  phone?: string;
  email?: string;
  website?: string;
  location?: string;
  avatarUrl?: string;
  linkedinUrl?: string;
  facebookUrl?: string;
  instagramUrl?: string;
}

export const generateVCard = (data: VCardData): string => {
  const lines: string[] = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${data.fullName}`,
  ];

  if (data.company) {
    lines.push(`ORG:${data.company}`);
  }

  if (data.roleTitle) {
    lines.push(`TITLE:${data.roleTitle}`);
  }

  if (data.phone) {
    lines.push(`TEL;TYPE=CELL:${data.phone}`);
  }

  if (data.email) {
    lines.push(`EMAIL:${data.email}`);
  }

  if (data.website) {
    lines.push(`URL:${data.website}`);
  }

  if (data.location) {
    lines.push(`ADR;TYPE=WORK:;;${data.location};;;;`);
  }

  if (data.linkedinUrl) {
    lines.push(`X-SOCIALPROFILE;TYPE=linkedin:${data.linkedinUrl}`);
  }

  if (data.facebookUrl) {
    lines.push(`X-SOCIALPROFILE;TYPE=facebook:${data.facebookUrl}`);
  }

  if (data.instagramUrl) {
    lines.push(`X-SOCIALPROFILE;TYPE=instagram:${data.instagramUrl}`);
  }

  lines.push('END:VCARD');

  return lines.join('\r\n');
};
