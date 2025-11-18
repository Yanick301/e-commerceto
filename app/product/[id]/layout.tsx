import { Metadata } from 'next'
import { ALL_PRODUCTS } from '@/lib/products'

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const productId = Number(params.id)
  const product = ALL_PRODUCTS.find(p => p.id === productId)

  if (!product) {
    return {
      title: 'Produit non trouvé | EZCENTIALS',
      description: 'Le produit que vous recherchez n\'existe pas.',
    }
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://ezcentials.vercel.app'
  const imageUrl = product.image || `${baseUrl}/placeholder.svg`

  return {
    title: `${product.name} | EZCENTIALS`,
    description: product.longDescription || product.description,
    keywords: [product.category, product.subcategory, product.name, 'luxusmode', 'premium'],
    openGraph: {
      type: 'product',
      title: product.name,
      description: product.longDescription || product.description,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 1200,
          alt: product.name,
        },
      ],
      siteName: 'EZCENTIALS',
    },
    twitter: {
      card: 'summary_large_image',
      title: product.name,
      description: product.longDescription || product.description,
      images: [imageUrl],
    },
    alternates: {
      canonical: `${baseUrl}/product/${product.id}`,
    },
    other: {
      'product:price:amount': product.price.toString(),
      'product:price:currency': 'EUR',
      'product:availability': 'in stock',
      'product:condition': 'new',
    },
  }
}

export default function ProductLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <>{children}</>
}

