import type { StrapiApp } from '@strapi/strapi/admin';
import gonksysIcon from './extensions/gonksys-icon.png';

export default {
  config: {
    auth: {
      logo: gonksysIcon,
    },
    menu: {
      logo: gonksysIcon,
    },
    head: {
      favicon: gonksysIcon,
      title: 'GONKSYS & Up Motion CMS',
    },
    theme: {
      light: {
        colors: {
          primary100: '#fff3e8',
          primary200: '#ffd7b3',
          primary500: '#ff6a00',
          primary600: '#e65700',
          primary700: '#c74b00',
          buttonPrimary500: '#ff6a00',
          buttonPrimary600: '#e65700',
          buttonPrimary700: '#c74b00',
        },
      },
      dark: {
        colors: {
          primary100: '#4d2a12',
          primary200: '#6b3916',
          primary500: '#ff6a00',
          primary600: '#ff7f2a',
          primary700: '#ff9a57',
          buttonPrimary500: '#ff6a00',
          buttonPrimary600: '#ff7f2a',
          buttonPrimary700: '#ff9a57',
        },
      },
    },
  },
  bootstrap(_app: StrapiApp) {},
};
