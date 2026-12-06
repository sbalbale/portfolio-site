import {defineField, defineType} from 'sanity'
import {orderRankField, orderRankOrdering} from '@sanity/orderable-document-list'

export default defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  orderings: [orderRankOrdering],
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
    }),
    defineField({
      name: 'category_tag',
      title: 'Category',
      type: 'string',
      description: 'Short, sentence case, e.g. Wearable tech',
    }),
    defineField({
      name: 'tech_stack',
      title: 'Tech stack',
      type: 'array',
      of: [{type: 'string'}],
      options: {layout: 'tags'},
      description: 'One tool per tag, e.g. C++, Arduino',
    }),
    defineField({
      name: 'short_description',
      title: 'Short Description',
      type: 'text',
    }),
    defineField({
      name: 'github_url',
      title: 'GitHub URL',
      type: 'url',
    }),
    orderRankField({type: 'project'}),
  ],
})
