declare module '*.module.scss' {
  const classes: { readonly [key: string]: string };
  export default classes;
}

declare module '*.module.css' {
  const classes: { readonly [key: string]: string };
  export default classes;
}

// Specific type for Blog.module.scss
declare module './Pages/Blog/Blog.module.scss' {
  const classes: {
    readonly blog: string;
    readonly container: string;
    readonly hero: string;
    readonly heroBackground: string;
    readonly heroContent: string;
    readonly heroTitle: string;
    readonly heroSubtitle: string;
    readonly heroStats: string;
    readonly stat: string;
    readonly statIcon: string;
    readonly statNumber: string;
    readonly statLabel: string;
    readonly latestPosts: string;
    readonly postsGrid: string;
    readonly postCard: string;
    readonly postImage: string;
    readonly categoryBadge: string;
    readonly postContent: string;
    readonly postMeta: string;
    readonly postDate: string;
    readonly postReadTime: string;
    readonly postAuthor: string;
    readonly postTitle: string;
    readonly postExcerpt: string;
    readonly postTags: string;
    readonly postTag: string;
    readonly dark: string;
  };
  export default classes;
}
