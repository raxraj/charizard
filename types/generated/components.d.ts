import type { Schema, Struct } from '@strapi/strapi';

export interface ArticleCallout extends Struct.ComponentSchema {
  collectionName: 'components_article_callouts';
  info: {
    description: 'An emphasized note: info, warning, success, or danger.';
    displayName: 'Callout';
  };
  attributes: {
    content: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 255;
      }>;
    type: Schema.Attribute.Enumeration<
      ['info', 'warning', 'success', 'danger']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'info'>;
  };
}

export interface ArticleCodeBlock extends Struct.ComponentSchema {
  collectionName: 'components_article_code_blocks';
  info: {
    description: 'A syntax-highlighted code block.';
    displayName: 'Code Block';
  };
  attributes: {
    code: Schema.Attribute.Text & Schema.Attribute.Required;
    explanation: Schema.Attribute.Text;
    filename: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 255;
      }>;
    highlights: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 255;
      }>;
    language: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 64;
      }>;
    title: Schema.Attribute.String &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 255;
      }>;
  };
}

export interface ArticleImage extends Struct.ComponentSchema {
  collectionName: 'components_article_images';
  info: {
    description: 'An image with optional caption and attribution.';
    displayName: 'Image';
  };
  attributes: {
    attribution: Schema.Attribute.Text;
    caption: Schema.Attribute.Text;
    media: Schema.Attribute.Media<'images'> & Schema.Attribute.Required;
  };
}

export interface ArticleInteractiveDemo extends Struct.ComponentSchema {
  collectionName: 'components_article_interactive_demos';
  info: {
    description: 'A safe, whitelisted interactive component driven by JSON configuration.';
    displayName: 'Interactive Demo';
  };
  attributes: {
    caption: Schema.Attribute.Text;
    config: Schema.Attribute.JSON;
    kind: Schema.Attribute.Enumeration<['architecture-diagram']> &
      Schema.Attribute.Required;
    title: Schema.Attribute.Text;
  };
}

export interface ArticleMermaid extends Struct.ComponentSchema {
  collectionName: 'components_article_mermaids';
  info: {
    description: 'A Mermaid diagram rendered from source code.';
    displayName: 'Mermaid';
  };
  attributes: {
    code: Schema.Attribute.Text & Schema.Attribute.Required;
    title: Schema.Attribute.Text;
  };
}

export interface ArticleQuote extends Struct.ComponentSchema {
  collectionName: 'components_article_quotes';
  info: {
    description: 'A blockquote with optional attribution.';
    displayName: 'Quote';
  };
  attributes: {
    attribution: Schema.Attribute.Text;
    content: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface ArticleRichText extends Struct.ComponentSchema {
  collectionName: 'components_article_rich_texts';
  info: {
    description: 'A block of Markdown rich text for prose.';
    displayName: 'Rich Text';
  };
  attributes: {
    content: Schema.Attribute.RichText & Schema.Attribute.Required;
  };
}

export interface ArticleTable extends Struct.ComponentSchema {
  collectionName: 'components_article_tables';
  info: {
    description: 'A Markdown table.';
    displayName: 'Table';
  };
  attributes: {
    content: Schema.Attribute.RichText & Schema.Attribute.Required;
  };
}

export interface ArticleTerminal extends Struct.ComponentSchema {
  collectionName: 'components_article_terminals';
  info: {
    description: 'A terminal command with optional output and explanation.';
    displayName: 'Terminal';
  };
  attributes: {
    command: Schema.Attribute.Text & Schema.Attribute.Required;
    explanation: Schema.Attribute.Text;
    output: Schema.Attribute.Text;
  };
}

export interface ArticleVideo extends Struct.ComponentSchema {
  collectionName: 'components_article_videos';
  info: {
    description: 'An embedded video from YouTube or Vimeo.';
    displayName: 'Video';
  };
  attributes: {
    caption: Schema.Attribute.Text;
    provider: Schema.Attribute.Enumeration<['YouTube', 'Vimeo']> &
      Schema.Attribute.Required;
    url: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 2048;
      }>;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'article.callout': ArticleCallout;
      'article.code-block': ArticleCodeBlock;
      'article.image': ArticleImage;
      'article.interactive-demo': ArticleInteractiveDemo;
      'article.mermaid': ArticleMermaid;
      'article.quote': ArticleQuote;
      'article.rich-text': ArticleRichText;
      'article.table': ArticleTable;
      'article.terminal': ArticleTerminal;
      'article.video': ArticleVideo;
    }
  }
}
