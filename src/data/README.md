# Blog Data Structure

This directory contains the blog data in a modular JSON structure for better performance and maintainability.

## File Structure

### 📁 **blogData.json** (Metadata)
Contains all blog post metadata:
- `id`: Unique identifier
- `slug`: URL-friendly identifier
- `title`: Post title
- `excerpt`: Short description
- `image`: Featured image path
- `tags`: Array of tags
- `authorId`: Reference to author in authors.json
- `date`: Publication date
- `category`: Post category
- `readTime`: Estimated reading time
- `status`: Publication status

### 📄 **blogContent.json** (Content)
Contains only the blog post content:
- `slug`: Matches blogData.json slug
- `content`: Array of content sections with HTML

### 👥 **authors.json** (Authors)
Contains author information:
- `id`: Unique author identifier
- `name`: Author name
- `avatar`: Author avatar image
- `bio`: Author biography

## Usage

The `blogDataLoader.ts` file combines all three JSON files into a single BlogPost array that the components can use.

### Benefits:
1. **Performance**: Grid loads only metadata, content loads on demand
2. **Maintainability**: No data duplication
3. **Scalability**: Easy to add new authors and posts
4. **Flexibility**: Different views can use different data sets

### Example Usage:
```typescript
import { blogPosts, getBlogPostBySlug } from './data/blogDataLoader';

// Get all posts for grid view
const allPosts = blogPosts;

// Get specific post with full content
const post = getBlogPostBySlug('nakba-palestinian-catastrophe-1948');
```
