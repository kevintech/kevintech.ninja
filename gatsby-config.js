/**
 * Configure your Gatsby site with this file.
 *
 * See: https://www.gatsbyjs.com/docs/reference/config-files/gatsby-config/
 */

/**
 * @type {import('gatsby').GatsbyConfig}
 */
module.exports = {
  siteMetadata: {
    title: `Kevin Herrarte ~ Software Architect`,
    blogTitle: `KevinTech's Blog`,
    author: {
      name: `Kevin Herrarte`,
      email: `hello@kevintech.ninja`,
      summary: `a Software Engineer who loves to code every day.`,
    },
    description: `Software Architect building Oracle APEX, PL/SQL, and JavaScript web and mobile solutions. Explore projects, writing, and professional experience.`,
    siteUrl: `https://kevintech.ninja/`,
    social: {
      twitter: `kevin_tech`,
      instagram: `kevintech.ninja`,
      github: `kevintech`,
      linkedin: `kherrarte`,
    },
  },
  plugins: [
    `gatsby-plugin-image`,
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        path: `${__dirname}/content/blog`,
        name: `blog`,
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `images`,
        path: `${__dirname}/src/images`,
      },
    },
    {
      resolve: `gatsby-transformer-remark`,
      options: {
        plugins: [
          {
            resolve: `gatsby-remark-images`,
            options: {
              maxWidth: 630,
            },
          },
          {
            resolve: `gatsby-remark-responsive-iframe`,
            options: {
              wrapperStyle: `margin-bottom: 1.0725rem`,
            },
          },
          `gatsby-remark-prismjs`,
        ],
      },
    },
    `gatsby-transformer-sharp`,
    `gatsby-plugin-sharp`,
    {
      resolve: `gatsby-plugin-feed`,
      options: {
        query: `
          {
            site {
              siteMetadata {
                title
                description
                siteUrl
                site_url: siteUrl
              }
            }
          }
        `,
        feeds: [
          {
            serialize: ({ query: { site, allMarkdownRemark } }) => {
              return allMarkdownRemark.nodes.map(node => {
                return Object.assign({}, node.frontmatter, {
                  description: node.excerpt,
                  date: node.frontmatter.date,
                  url: new URL(node.fields.slug, site.siteMetadata.siteUrl)
                    .href,
                  guid: new URL(node.fields.slug, site.siteMetadata.siteUrl)
                    .href,
                  custom_elements: [{ "content:encoded": node.html }],
                })
              })
            },
            query: `{
              allMarkdownRemark(sort: {frontmatter: {date: DESC}}) {
                nodes {
                  excerpt
                  html
                  fields {
                    slug
                  }
                  frontmatter {
                    title
                    date
                  }
                }
              }
            }`,
            output: "/rss.xml",
            title: "KevinTech's Blog RSS Feed",
          },
        ],
      },
    },
    {
      resolve: `gatsby-plugin-sitemap`,
      options: {
        serialize: ({ path }) => {
          return {
            url: path,
            changefreq: `weekly`,
            priority: 0.7,
          }
        },
      },
    },
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: `KevinTech's Blog`,
        short_name: `KevinTech`,
        start_url: `/`,
        background_color: `#ffffff`,
        // This will impact how browsers show your PWA/website
        // https://css-tricks.com/meta-theme-color-and-trickery/
        theme_color: `#831790`,
        display: `minimal-ui`,
        icon: `src/images/kevintech-icon.png`, // This path is relative to the root of the site.
      },
    },
  ],
}
