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

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'service.accordion-item': ServiceAccordionItem;
    }
  }
}
