"use client"

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Star, ShoppingCart, ArrowLeft, Truck, RotateCcw, Shield } from 'lucide-react'
import { useCart } from '@/lib/cart-context'
import { useLanguage } from '@/lib/language-context'
import { t } from '@/lib/i18n'

export default function ProductDetailClient({ product }: { product: any }) {
  const { addToCart, items } = useCart()
  const { language } = useLanguage()
  const [quantity, setQuantity] = useState(1)
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || '')
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || '')
  const [addedToCart, setAddedToCart] = useState(false)

  if (!product) return <div className="p-8">{t(language, 'product.notFound')}</div>

  const handleAddToCart = () => {
    const finalPrice = product.discount ? product.price : (product.originalPrice || product.price)
    addToCart({ id: product.id, name: product.name, price: finalPrice, image: product.image, quantity })
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  const relatedProducts = []

  return (
    <div className="min-h-screen bg-background">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/" className="flex items-center gap-2 text-accent hover:text-accent/80 mb-8 font-light text-sm tracking-wide">
          <ArrowLeft size={16} /> {t(language, 'product.backToCollection')}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
          <div className="lg:col-span-1">
            <div className="bg-secondary/10 rounded-lg overflow-hidden mb-6 aspect-square flex items-center justify-center relative">
              <Image src={product.image || '/placeholder.svg'} alt={product.name} fill className="object-cover" priority sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[1,2,3,4].map(i => (
                <button key={i} className="bg-secondary/10 rounded-lg overflow-hidden aspect-square hover:border-2 hover:border-accent transition-all relative">
                  <Image src={product.image || '/placeholder.svg'} alt={`Galerie ${i}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-1 flex flex-col">
            <div className="mb-6">
              <div className="inline-block">
                <span className="text-xs font-light tracking-widest text-accent uppercase bg-accent/10 px-3 py-1 rounded-full">{product.category}</span>
              </div>
            </div>

            <h1 className="font-serif text-4xl font-light text-foreground mb-4">{product.name}</h1>

            <div className="flex items-center gap-3 mb-6">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className={i < Math.round(product.rating || 4) ? 'fill-accent text-accent' : 'text-border'} />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">({product.reviews})</span>
            </div>

            <p className="text-lg text-muted-foreground font-light mb-8 leading-relaxed">{product.longDescription || product.description}</p>

            <div className="mb-8">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="font-serif text-3xl font-light text-foreground">€{product.price.toFixed(2)}</span>
                {product.originalPrice && <span className="text-xl text-muted-foreground line-through font-light">€{product.originalPrice.toFixed(2)}</span>}
                {product.discount && <span className="text-sm font-bold text-accent">-{product.discount}%</span>}
              </div>
              {product.discount && <p className="text-sm text-accent font-light">{t(language, 'product.specialOffer')}</p>}
            </div>

            {product.sizes?.length > 0 && (
              <div className="mb-6">
                <label className="text-sm font-light tracking-widest text-foreground uppercase mb-3 block">{t(language, 'product.size')}</label>
                <div className="flex flex-wrap gap-2">{product.sizes.map((s: string) => (
                  <button key={s} onClick={() => setSelectedSize(s)} className={`px-4 py-2 border text-sm font-light ${selectedSize === s ? 'border-accent bg-accent text-accent-foreground' : 'border-border hover:border-accent'}`}>{s}</button>
                ))}</div>
              </div>
            )}

            <div className="flex gap-4 mb-8">
              <div className="flex items-center border border-border rounded-lg">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-3">−</button>
                <span className="px-6 py-3 font-light text-foreground border-x border-border">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-3">+</button>
              </div>

              <button onClick={handleAddToCart} className={`flex-1 btn-luxury-filled flex items-center justify-center gap-2 transition-all ${addedToCart ? 'bg-green-600 text-white' : ''}`}>
                <ShoppingCart size={20} /> {addedToCart ? t(language, 'product.addedToCart') : t(language, 'product.addToCart')}
              </button>
            </div>

            <div className="space-y-3 pt-8 border-t border-border">
              <div className="flex gap-3"><Truck size={20} className="text-accent flex-shrink-0" /><div><p className="text-sm font-light text-foreground">{t(language, 'product.freeShipping')}</p><p className="text-xs text-muted-foreground">{t(language, 'product.freeShippingFrom')}</p></div></div>
              <div className="flex gap-3"><RotateCcw size={20} className="text-accent flex-shrink-0" /><div><p className="text-sm font-light text-foreground">{t(language, 'product.freeReturn')}</p><p className="text-xs text-muted-foreground">{t(language, 'product.freeReturnWithin')}</p></div></div>
              <div className="flex gap-3"><Shield size={20} className="text-accent flex-shrink-0" /><div><p className="text-sm font-light text-foreground">{t(language, 'product.warranty')}</p><p className="text-xs text-muted-foreground">{t(language, 'product.warrantyFull')}</p></div></div>
            </div>
          </div>

          <div className="lg:col-span-1">
            {/* Placeholder for StickyBuyBox: use existing component if desired */}
          </div>
        </div>
      </main>
    </div>
  )
}
