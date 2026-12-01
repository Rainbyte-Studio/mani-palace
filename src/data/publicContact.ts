const phone = '+30 217 7000 389';
const email = 'info@hellenicshipbuildingind.com';

export const publicContact = {
  phone,
  phoneHref: `tel:${phone.replaceAll(' ', '')}`,
  email,
  emailHref: `mailto:${email}`,
};
