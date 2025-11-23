/**
 * [다이나믹 라우트]
 * SSR Rendered Product Page
 * SSR : Server Side Rendering
 * This page is generated on each request.
 */

type Props = {
    params: {
        slug: string;
    };
};

export default async function Page({ params }: Props) {
    
  const { slug } = await params ;
    return <h1>{slug} Page</h1>;
}

/** 
 * SSG : Static Site Generation
 * This function generates static params for the dynamic route. 
 */
export async function generateStaticParams({ params }: Props) {
    const products = ["pants", "skirt"];

    return products.map((product) => ({
        slug: product,
    }));
}  