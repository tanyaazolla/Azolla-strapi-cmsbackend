import type { Schema, Attribute } from '@strapi/strapi';

export interface ArticleInfoArticleInfo extends Schema.Component {
  collectionName: 'components_article_info_article_infos';
  info: {
    displayName: 'article-info';
  };
  attributes: {
    category: Attribute.String & Attribute.Required;
    title: Attribute.String & Attribute.Required;
  };
}

export interface ChipChip extends Schema.Component {
  collectionName: 'components_chip_chips';
  info: {
    displayName: 'chip';
  };
  attributes: {
    keypoint: Attribute.String & Attribute.Required;
    description: Attribute.String & Attribute.Required;
    image: Attribute.Media & Attribute.Required;
  };
}

export interface CustomerCustomer extends Schema.Component {
  collectionName: 'components_customer_customers';
  info: {
    displayName: 'customer';
    description: '';
  };
  attributes: {
    feedback: Attribute.Text & Attribute.Required;
    name: Attribute.String;
    role: Attribute.Text & Attribute.Required;
    image: Attribute.Media;
  };
}

export interface FooterDetailsFooterDetails extends Schema.Component {
  collectionName: 'components_footer-details_footer-details';
  info: {
    displayName: 'footer-details';
    description: '';
  };
  attributes: {
    text: Attribute.String & Attribute.Required;
    changingText: Attribute.JSON & Attribute.Required;
  };
}

export interface ImpactsImpacts extends Schema.Component {
  collectionName: 'components_impacts_impacts';
  info: {
    displayName: 'impacts';
  };
  attributes: {
    title: Attribute.Text & Attribute.Required;
    description: Attribute.Text & Attribute.Required;
  };
}

export interface JobRolesJobRoles extends Schema.Component {
  collectionName: 'components_job_roles_job_roles';
  info: {
    displayName: 'job-roles';
    description: '';
  };
  attributes: {
    role: Attribute.String & Attribute.Required;
    location: Attribute.String & Attribute.Required;
    link: Attribute.Text & Attribute.Required;
  };
}

export interface JobJob extends Schema.Component {
  collectionName: 'components_job_jobs';
  info: {
    displayName: 'job';
    description: '';
  };
  attributes: {
    team: Attribute.String & Attribute.Required;
    jobRoles: Attribute.Component<'job-roles.job-roles', true> &
      Attribute.Required;
  };
}

export interface SectionSection extends Schema.Component {
  collectionName: 'components_section_sections';
  info: {
    displayName: 'section';
  };
  attributes: {
    title: Attribute.String & Attribute.Required;
    content: Attribute.RichText & Attribute.Required;
  };
}

declare module '@strapi/types' {
  export module Shared {
    export interface Components {
      'article-info.article-info': ArticleInfoArticleInfo;
      'chip.chip': ChipChip;
      'customer.customer': CustomerCustomer;
      'footer-details.footer-details': FooterDetailsFooterDetails;
      'impacts.impacts': ImpactsImpacts;
      'job-roles.job-roles': JobRolesJobRoles;
      'job.job': JobJob;
      'section.section': SectionSection;
    }
  }
}
