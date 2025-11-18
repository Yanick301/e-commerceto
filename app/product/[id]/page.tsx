'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import Header from '@/components/header'
import Footer from '@/components/footer'
import { ALL_PRODUCTS } from '@/lib/products'
import { useCart } from '@/lib/cart-context'
import { Star, ShoppingCart, ArrowLeft, CheckCircle, Truck, RotateCcw, Shield } from 'lucide-react'

export default function ProductDetail() {
  const params = useParams()
  const productId = Number(params.id)
  const product = ALL_PRODUCTS.find(p => p.id === productId)
  const { items, addToCart } = useCart()
  
  const [quantity, setQuantity] = useState(1)
  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] || '')
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || '')
  const [addedToCart, setAddedToCart] = useState(false)

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header cartCount={items.length} onCartClick={() => {}} />
        <main className="max-w-7xl mx-auto px-4 py-12">
          <p className="text-center text-lg text-muted-foreground">Produkt nicht gefunden</p>
        </main>
        <Footer />
      </div>
    )
  }

  const handleAddToCart = () => {
    const finalPrice = product.discount ? product.price : (product.originalPrice || product.price)
    addToCart({
      id: product.id,
      name: product.name,
      price: finalPrice,
      image: product.image,
      quantity,
    })
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  const relatedProducts = ALL_PRODUCTS.filter(
    p => p.category === product.category && p.id !== product.id
  ).slice(0, 4)

  return (
    <div className="min-h-screen bg-background">
      <Header cartCount={items.length} onCartClick={() => {}} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/" className="flex items-center gap-2 text-accent hover:text-accent/80 mb-8 font-light text-sm tracking-wide">
          <ArrowLeft size={16} />
          Zurück zur Kollektion
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div>
            <div className="bg-secondary/10 rounded-lg overflow-hidden mb-6 aspect-square flex items-center justify-center relative">
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            {/* Gallery thumbnails */}
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map(i => (
                <button key={i} className="bg-secondary/10 rounded-lg overflow-hidden aspect-square hover:border-2 hover:border-accent transition-all relative">
                  <Image 
                    src={product.image || "/placeholder.svg"} 
                    alt={`Galerie ${i}`} 
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 25vw, 12.5vw"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col">
            <div className="mb-6">
              <div className="inline-block">
                <span className="text-xs font-light tracking-widest text-accent uppercase bg-accent/10 px-3 py-1 rounded-full">
                  {product.category}
                </span>
              </div>
            </div>

            <h1 className="font-serif text-5xl font-light text-foreground mb-4">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={i < Math.round(product.rating || 4) ? 'fill-accent text-accent' : 'text-border'}
                  />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">({product.reviews} avis)</span>
            </div>

            {/* Description */}
            <p className="text-lg text-muted-foreground font-light mb-8 leading-relaxed">
              {product.longDescription || product.description}
            </p>

            {product.material && (
              <div className="bg-secondary/5 border border-border rounded-lg p-4 mb-8">
                <p className="text-sm font-light text-muted-foreground mb-2">Matériau</p>
                <p className="font-light text-foreground">{product.material}</p>
              </div>
            )}

            {/* Price section */}
            <div className="mb-8">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="font-serif text-4xl font-light text-foreground">
                  €{product.price.toFixed(2)}
                </span>
                {product.originalPrice && (
                  <span className="text-xl text-muted-foreground line-through font-light">
                    €{product.originalPrice.toFixed(2)}
                  </span>
                )}
                {product.discount && (
                  <span className="text-sm font-bold text-accent">-{product.discount}%</span>
                )}
              </div>
              {product.discount && (
                <p className="text-sm text-accent font-light">Offre spéciale active</p>
              )}
            </div>

            {/* Size selector */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-6">
                <label className="text-sm font-light tracking-widest text-foreground uppercase mb-3 block">
                  Taille
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 border text-sm font-light transition-all ${
                        selectedSize === size
                          ? 'border-accent bg-accent text-accent-foreground'
                          : 'border-border hover:border-accent'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Color selector */}
            {product.colors && product.colors.length > 0 && (
              <div className="mb-8">
                <label className="text-sm font-light tracking-widest text-foreground uppercase mb-3 block">
                  Couleur
                </label>
                <div className="flex flex-wrap gap-3">
                  {product.colors.map(color => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 border text-sm font-light transition-all ${
                        selectedColor === color
                          ? 'border-accent bg-accent text-accent-foreground'
                          : 'border-border hover:border-accent'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity and Add to cart */}
            <div className="flex gap-4 mb-8">
              <div className="flex items-center border border-border rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-3 hover:bg-secondary/10 transition-colors"
                >
                  −
                </button>
                <span className="px-6 py-3 font-light text-foreground border-x border-border">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-3 hover:bg-secondary/10 transition-colors"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className={`flex-1 btn-luxury-filled flex items-center justify-center gap-2 transition-all ${
                  addedToCart ? 'bg-green-600 text-white border-green-600' : ''
                }`}
              >
                <ShoppingCart size={20} />
                  {addedToCart ? 'Zum Warenkorb hinzugefügt!' : 'IN DEN WARENKORB'}
              </button>
            </div>

            <div className="space-y-3 pt-8 border-t border-border">
              <div className="flex gap-3">
                <Truck size={20} className="text-accent flex-shrink-0" />
                <div>
                  <p className="text-sm font-light text-foreground">Kostenloser Versand</p>
                  <p className="text-xs text-muted-foreground">Ab 100€</p>
                </div>
              </div>
              <div className="flex gap-3">
                <RotateCcw size={20} className="text-accent flex-shrink-0" />
                <div>
                  <p className="text-sm font-light text-foreground">Kostenfreie Rückgabe</p>
                  <p className="text-xs text-muted-foreground">Innerhalb von 30 Tagen</p>
                </div>
              </div>
              <div className="flex gap-3">
                <Shield size={20} className="text-accent flex-shrink-0" />
                <div>
                  <p className="text-sm font-light text-foreground">2 Jahre Garantie</p>
                  <p className="text-xs text-muted-foreground">Vollständige Abdeckung</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related products */}
        {relatedProducts.length > 0 && (
          <div className="border-t border-border pt-16">
            <div className="text-center mb-12">
              <span className="text-xs font-light tracking-widest text-accent uppercase">Découvrez aussi</span>
              <h2 className="font-serif text-5xl font-light text-foreground mt-4">
                  Ähnliche Produkte
                </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map(prod => (
                <Link
                  key={prod.id}
                  href={`/product/${prod.id}`}
                  className="group bg-card border border-border rounded-lg overflow-hidden hover:border-accent transition-all"
                >
                  <div className="bg-muted h-64 overflow-hidden relative">
                    <Image
                      src={prod.image || "/placeholder.svg"}
                      alt={prod.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif font-light text-foreground mb-2 group-hover:text-accent transition-colors">
                      {prod.name}
                    </h3>
                    <div className="flex items-baseline gap-2">
                      <p className="font-serif text-lg font-light text-foreground">
                        €{prod.price.toFixed(2)}
                      </p>
                      {prod.originalPrice && (
                        <p className="text-sm text-muted-foreground line-through">
                          €{prod.originalPrice.toFixed(2)}
                        </p>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
