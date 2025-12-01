import * as ReactHelmetAsync from 'react-helmet-async';
const Helmet = (ReactHelmetAsync as any).Helmet || (ReactHelmetAsync as any).default?.Helmet;

interface SEOProps {
    title: string;
    description: string;
    name?: string;
    type?: string;
    schema?: string;
}

const SEO = ({ title, description, name = 'Discovering Wellness', type = 'website', schema }: SEOProps) => {
    return (
        <Helmet>
            {/* Standard metadata tags */}
            <title>{title} | {name}</title>
            <meta name='description' content={description} />

            {/* Facebook tags */}
            <meta property="og:type" content={type} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />

            {/* Twitter tags */}
            <meta name="twitter:creator" content={name} />
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />

            {/* Schema Markup */}
            {schema && (
                <script type="application/ld+json">
                    {schema}
                </script>
            )}
        </Helmet>
    );
};

export default SEO;
