import es from '../../i18n/es.yml?raw';
import fr from '../../i18n/fr.yml?raw';
import en from '../../i18n/en.yml?raw';
import de from '../../i18n/de.yml?raw';
import esGlobal from '../../../../../i18n/es.yml?raw';
import frGlobal from '../../../../../i18n/fr.yml?raw';
import enGlobal from '../../../../../i18n/en.yml?raw';
import deGlobal from '../../../../../i18n/de.yml?raw';
import yaml from 'yaml';

const linkArgTypes = {
  linkLabel: {
    control: 'text',
    description: 'Libellé du lien en dessous du bouton',
    type: {
      value: 'string'
    },
    table: { disable: true }
  },
  linkHref: {
    control: 'text',
    description: 'URL du lien en dessous du bouton',
    type: {
      value: 'string'
    },
    table: { disable: true }
  }
};

const connectArgTypes = {
  id: {
    control: 'text',
    description: 'Attribut id du bouton',
    type: {
      value: 'string'
    },
    table: { category: 'attributes' }
  },
  lang: {
    control: {
      type: 'select',
      labels: {
        fr: 'Français',
        en: 'Anglais',
        es: 'Espagnol',
        de: 'Allemand'
      }
    },
    description: 'Langue du texte',
    options: ['fr', 'en', 'es', 'de']
  },
  markup: {
    control: { type: 'select' },
    description: 'Type de balise HTML',
    options: ['button', 'a']
  },
  disabled: {
    control: 'boolean',
    description: 'Désactive le bouton',
    type: {
      value: 'boolean'
    }
  },
  ...linkArgTypes
};

const connectArgs = {
  linkLabel: 'Qu’est-ce que [Nom du service] ?',
  linkHref: '#',
  markup: 'button',
  lang: 'fr',
  disabled: false,
  id: 'connect'
};

const getLang = (lang) => {
  switch (lang) {
    case 'es':
      return yaml.parse(es);
    case 'en':
      return yaml.parse(en);
    case 'de':
      return yaml.parse(de);
    default:
      return yaml.parse(fr);
  }
};

const getGlobalLang = (lang) => {
  switch (lang) {
    case 'es':
      return yaml.parse(esGlobal);
    case 'en':
      return yaml.parse(enGlobal);
    case 'de':
      return yaml.parse(deGlobal);
    default:
      return yaml.parse(frGlobal);
  }
};

const connectProps = (args) => {
  const connect = {
    id: args.id || undefined,
    login: getLang(args.lang).default.login,
    markup: args.markup || connectArgs.markup,
    disabled: args.disabled || connectArgs.disabled,
    brand: getLang('fr').default.brand,
    link: {
      label: getLang(args.lang).default.link,
      href: args.linkHref || connectArgs.linkHref,
      newWindow: getGlobalLang(args.lang).blank
    }
  };

  return connect;
};

export { connectArgTypes, connectArgs, connectProps };
