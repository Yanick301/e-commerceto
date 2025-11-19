'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import Header from '@/components/header'
import Footer from '@/components/footer'
import StickyBuyBox from '@/components/sticky-buy-box'
import { ALL_PRODUCTS } from '@/lib/products'
import { useCart } from '@/lib/cart-context'
import { Star, ShoppingCart, ArrowLeft, CheckCircle, Truck, RotateCcw, Shield } from 'lucide-react'

export default function ProductDetail() {
  import React from 'react'
  import ProductDetailClient from '@/components/product-detail-client'
  import fs from 'fs'
  import path from 'path'

  function loadProducts() {
    // Prefer imported scraped products if present
    try {
      const importedPath = path.resolve(process.cwd(), 'lib', 'imported_products.ts')
      if (fs.existsSync(importedPath)) {
        // require the compiled JS version if available, otherwise attempt TS require via ts-node won't work here
        // but importing the generated file using require on .ts may fail in some environments; instead try the JSON
        // fallback: require generated JSON at scripts/scrape-output/all-24s-products.json processed by import script
        try {
          // if import file was generated as JS/TS module, try to require its JS built output
          // attempt to require the JSON produced by the import step
          const jsonPath = path.resolve(process.cwd(), 'scripts', 'scrape-output', 'all-24s-products.json')
          if (fs.existsSync(jsonPath)) {
            const raw = require(jsonPath)
            // normalize into product shapes
            return raw.map((p, i) => ({
              id: 10000 + i + 1,
              name: p.title || `Product ${i + 1}`,
              category: p._source_category || '24s',
              subcategory: p.subcategory || '',
              price: Number((parseFloat((p.price || '').replace(/[^0-9.,]/g, '').replace(',', '.')) || (Math.random() * 300 + 50)).toFixed(2)),
              image: (p.images && p.images[0]) || '/placeholder.svg',
              description: p.description || '',
              longDescription: p.description || '',
              rating: 4.2,
              reviews: Math.floor(Math.random() * 200),
              quantity: 10,
              material: (p.specs || []).join('; '),
              sizes: p.sizes || [],
              colors: p.colors || [],
            }))
          }
        } catch (e) {
          // ignore and fallback
        }
      }
    } catch (e) {
      // ignore
    }

    // Fallback to original product list
    // import lazily to avoid heavy module loads in some contexts
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const productsModule = require('@/lib/products')
    return productsModule.ALL_PRODUCTS || productsModule.default || []
  }

  const PRODUCTS = loadProducts()

  export async function generateStaticParams() {
    return PRODUCTS.map((p: any) => ({ id: String(p.id) }))
  }

  export default function Page({ params }: { params: { id: string } }) {
    const productId = Number(params.id)
    const product = PRODUCTS.find((p: any) => p.id === productId)

    return <ProductDetailClient product={product} />
  }
        <main className="max-w-7xl mx-auto px-4 py-12">
