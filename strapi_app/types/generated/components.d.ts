import type { Schema, Struct } from '@strapi/strapi';

export interface ServiceAccordionItem extends Struct.ComponentSchema {
  collectionName: 'components_service_accordion_items';
  info: {
    description: '';
    displayName: 'accordion-item';
  };
  attributes: {
    content: Schema.Attribute.RichText & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface UpmotionHighlightItem extends Struct.ComponentSchema {
  collectionName: 'components_upmotion_highlight_items';
  info: {
    description: 'Item de destaque, solu\u00E7\u00E3o ou objetivo estrat\u00E9gico da Up Motion';
    displayName: 'highlight-item';
  };
  attributes: {
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface UpmotionLinkItem extends Struct.ComponentSchema {
  collectionName: 'components_upmotion_link_items';
  info: {
    description: 'Link de navega\u00E7\u00E3o ou rodap\u00E9 da Up Motion';
    displayName: 'link-item';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface UpmotionMetadataItem extends Struct.ComponentSchema {
  collectionName: 'components_upmotion_metadata_items';
  info: {
    description: 'Par chave/valor para fichas t\u00E9cnicas de projetos e p\u00E1ginas Up Motion';
    displayName: 'metadata-item';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    value: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'service.accordion-item': ServiceAccordionItem;
      'upmotion.highlight-item': UpmotionHighlightItem;
      'upmotion.link-item': UpmotionLinkItem;
      'upmotion.metadata-item': UpmotionMetadataItem;
    }
  }
}
