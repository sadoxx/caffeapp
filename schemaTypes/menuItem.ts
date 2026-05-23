import {defineType, defineField} from 'sanity'

export const menuItemType = defineType({
  name: 'menuItem',
  title: 'Menu Item',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Item Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'price',
      title: 'Price',
      type: 'number',
      validation: (rule) => rule.min(0),
    }),
    defineField({
      name: 'image',
      title: 'Item Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'reference',
      to: [{type: 'category'}],
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'labels',
      title: 'Dietary Labels',
      type: 'array',
      of: [{type: 'string'}],
      options: {
        list: [
          {title: 'Vegan', value: 'vegan'},
          {title: 'Gluten-Free', value: 'gf'},
          {title: 'Contains Nuts', value: 'nuts'},
          {title: 'High Caffeine', value: 'caffeine'},
        ],
        layout: 'grid',
      },
    }),
  ],
})
