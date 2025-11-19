'use client'

import { useState, useMemo, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import Header from '@/components/header'
import Features from '@/components/features'
import Newsletter from '@/components/newsletter'
import Footer from '@/components/footer'
import Cart from '@/components/cart'
import ProductCard from '@/components/product-card'
import SortFilter, { SortOption } from '@/components/sort-filter'
import { useCart } from '@/lib/cart-context'
import { useLanguage } from '@/lib/language-context'
import { t } from '@/lib/i18n'
import { ALL_PRODUCTS, Product, getCategories, getDiscountedProducts } from '@/lib/products'

export default function Home() {
  const { items, addToCart, removeFromCart, updateQuantity } = useCart()
  const { language } = useLanguage()
  const [showCart, setShowCart] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [showProductView, setShowProductView] = useState(false)
  const [sortOption, setSortOption] = useState<SortOption>('newest')

  const categories = getCategories()
  const router = useRouter()

  useEffect(() => {
    if (typeof window === 'undefined') return
    const params = new URLSearchParams(window.location.search)
    const cat = params.get('category')
    if (cat) {
      try {
        setSelectedCategory(decodeURIComponent(cat))
        setShowProductView(true)
      } catch (e) {
        setSelectedCategory(cat)
        setShowProductView(true)
      }
    }
  }, [])

  const filteredProducts = useMemo(() => {
    let results = ALL_PRODUCTS

    if (selectedCategory) {
      results = results.filter(p => p.category === selectedCategory)
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      results = results.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.subcategory.toLowerCase().includes(query)
      )
    }

    // Sort products
    const sorted = [...results].sort((a, b) => {
      switch (sortOption) {
        case 'price-low':
          return a.price - b.price
        case 'price-high':
          return b.price - a.price
        case 'name':
          return a.name.localeCompare(b.name)
        case 'newest':
          return b.id - a.id
        case 'oldest':
          return a.id - b.id
        default:
          return 0
      }
    })

    return sorted
  }, [selectedCategory, searchQuery, sortOption])

  const handleAddToCart = (product: Product) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.discount ? product.price : (product.originalPrice || product.price),
      image: product.image,
    })
  }

  if (showCart) {
    return (
      <div className="min-h-screen bg-background">
        <Header cartCount={items.length} onCartClick={() => setShowCart(!showCart)} />
        <Cart items={items} onRemove={removeFromCart} onUpdateQuantity={updateQuantity} />
      </div>
    )
  }

  if (!showProductView) {
    return (
      <div className="min-h-screen bg-background">
        <Header cartCount={items.length} onCartClick={() => setShowCart(true)} />

        {/* Hero Section - Élégant et classe */}
        <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
          {/* Image de fond élégante avec overlay */}
          <div className="absolute inset-0 -z-10">
            <Image 
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop"
              alt="Luxury Fashion Background" 
              fill
              priority
              className="object-cover"
              quality={90}
            />
            <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/80 to-background/60"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent"></div>
          </div>
          
          {/* Éléments décoratifs animés élégants */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-10 w-72 h-72 bg-accent/30 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{animationDelay: '2s'}}></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/10 rounded-full mix-blend-multiply filter blur-3xl animate-pulse" style={{animationDelay: '4s'}}></div>
          </div>
          
          {/* Motif géométrique subtil */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-0 left-0 w-full h-full" style={{
              backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)',
              backgroundSize: '40px 40px'
            }}></div>
          </div>

          <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto">
            {/* Badge élégant */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-background/80 backdrop-blur-sm border border-accent/20 rounded-full mb-6 animate-fade-in">
              <span className="text-xs font-light tracking-widest text-accent uppercase">{t(language, 'home.welcome')}</span>
              <span className="w-1 h-1 bg-accent rounded-full"></span>
              <span className="text-xs font-light text-muted-foreground">Premium Collection</span>
            </div>
            
            {/* Titre principal élégant */}
            <h1 className="font-serif text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-light text-foreground mt-6 mb-8 text-balance leading-[0.9] animate-fade-in tracking-tight" style={{animationDelay: '0.2s'}}>
              {t(language, 'home.heroTitle')}
            </h1>
            
            {/* Sous-titre raffiné */}
            <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground font-light max-w-3xl mx-auto mb-12 leading-relaxed animate-fade-in" style={{animationDelay: '0.4s'}}>
              {t(language, 'home.heroSubtitle')}
            </p>
            
            {/* Boutons d'action élégants */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in" style={{animationDelay: '0.6s'}}>
              <button
                onClick={() => setShowProductView(true)}
                className="btn-luxury-filled px-12 py-4 text-base hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                {t(language, 'home.discoverCollection')}
              </button>
              <button
                onClick={() => {
                  const featured = document.getElementById('featured-products')
                  featured?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="btn-luxury px-12 py-4 text-base hover:scale-105 transition-all duration-300"
              >
                {t(language, 'home.discover')}
              </button>
            </div>
            
            {/* Images de produits élégantes en carrousel */}
            <div className="mt-12 flex justify-center gap-4 sm:gap-6 animate-fade-in" style={{animationDelay: '0.8s'}}>
              {getDiscountedProducts().slice(0, 3).map((product, idx) => (
                <div 
                  key={product.id}
                  className="relative group cursor-pointer"
                  onClick={() => {
                    router.push(`/product/${product.id}`)
                  }}
                >
                  <div className="relative w-32 h-40 sm:w-40 sm:h-56 overflow-hidden rounded-lg shadow-xl border border-border/50 group-hover:border-accent transition-all duration-300 group-hover:scale-105">
                    <Image 
                      src={product.image} 
                      alt={product.name} 
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      sizes="(max-width: 640px) 128px, 160px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-2 left-2 right-2">
                        <p className="text-white text-xs font-light truncate">{product.name}</p>
                        <p className="text-accent text-sm font-light">€{product.price.toFixed(2)}</p>
                      </div>
                    </div>
                    {product.discount && (
                      <div className="absolute top-2 right-2 bg-accent text-accent-foreground px-2 py-1 text-xs font-bold rounded">
                        -{product.discount}%
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
            
            {/* Indicateur de scroll élégant */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
              <div className="w-6 h-10 border-2 border-foreground/30 rounded-full flex items-start justify-center p-2">
                <div className="w-1 h-3 bg-foreground/50 rounded-full"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Promotions Section - Élégante et structurée */}
        <section id="featured-products" className="py-20 bg-gradient-to-b from-background to-muted/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="text-xs font-light tracking-widest text-accent uppercase">{t(language, 'home.currentPromotions')}</span>
              <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light text-foreground mt-4 mb-4">
                {t(language, 'home.exclusiveOffers')}
              </h2>
              <div className="w-24 h-px bg-accent mx-auto"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {getDiscountedProducts().slice(0, 3).map((promo, idx) => (
                <div 
                  key={promo.id} 
                  className="group bg-card border border-border rounded-xl overflow-hidden hover:border-accent transition-all duration-300 hover:shadow-2xl cursor-pointer"
                  onClick={() => router.push(`/product/${promo.id}`)}
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <div className="relative h-64 overflow-hidden">
                    <Image 
                      src={promo.image} 
                      alt={promo.name} 
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 text-sm font-bold rounded-full shadow-lg">
                      -{promo.discount}%
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <div className="p-6">
                    <h4 className="font-serif text-xl font-light mb-2 group-hover:text-accent transition-colors">{promo.name}</h4>
                    <p className="text-sm text-muted-foreground font-light mb-4 line-clamp-2">{promo.description}</p>
                    <div className="flex items-baseline gap-3">
                      <span className="font-serif text-2xl font-light text-foreground">€{promo.price.toFixed(2)}</span>
                      {promo.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through">€{promo.originalPrice.toFixed(2)}</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Nouveautés - Grille produits (20 articles) */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-light tracking-widest text-accent uppercase">Nouveautés</span>
                <h3 className="font-serif text-3xl font-light text-foreground mt-2">Sélection du moment</h3>
              </div>
              <div className="text-sm text-muted-foreground">17 articles disponibles</div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {ALL_PRODUCTS.slice(0, 20).map((product, idx) => (
                <div key={product.id} className="animate-in fade-in slide-in-from-bottom-4" style={{ animationDelay: `${idx * 30}ms` }}>
                  <ProductCard product={product} onAddToCart={() => handleAddToCart(product)} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Category Showcase Sections - Design élégant et structuré */}
        <section className="py-32 bg-background space-y-40">
          {categories.map((category, index) => {
            const categoryProducts = ALL_PRODUCTS.filter(p => p.category === category)
            const isEven = index % 2 === 0

            return (
              <div key={category} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className={`flex flex-col lg:flex-row gap-16 items-center ${isEven ? 'lg:flex-row-reverse' : ''}`}>
                  {/* Text Content - Amélioré */}
                  <div className="flex-1 space-y-6">
                    <div>
                      <span className="text-xs font-light tracking-widest text-accent uppercase">{category}</span>
                      <h2 className="font-serif text-5xl sm:text-6xl md:text-7xl font-light text-foreground mt-4 mb-6 text-balance leading-tight">
                        {category === 'Homme' && t(language, 'categories.homme.title')}
                        {category === 'Femme' && t(language, 'categories.femme.title')}
                        {category === 'Fitness Luxe' && t(language, 'categories.fitness.title')}
                        {category === 'Accessoires' && t(language, 'categories.accessoires.title')}
                      </h2>
                      <div className="w-20 h-px bg-accent mb-6"></div>
                    </div>
                    <p className="text-lg sm:text-xl text-muted-foreground font-light leading-relaxed max-w-2xl">
                      {category === 'Homme' && t(language, 'categories.homme.description')}
                      {category === 'Femme' && t(language, 'categories.femme.description')}
                      {category === 'Fitness Luxe' && t(language, 'categories.fitness.description')}
                      {category === 'Accessoires' && t(language, 'categories.accessoires.description')}
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                      <button
                        onClick={() => {
                          router.push(`/?category=${encodeURIComponent(category)}`)
                          setSelectedCategory(category)
                          setShowProductView(true)
                        }}
                        className="btn-luxury-filled flex-1 hover:scale-105 transition-transform duration-300"
                      >
                        {t(language, 'home.viewCollection')}
                      </button>
                      <button
                        onClick={() => {
                          router.push(`/?category=${encodeURIComponent(category)}`)
                          setSelectedCategory(category)
                          setShowProductView(true)
                        }}
                        className="btn-luxury flex-1 hover:scale-105 transition-transform duration-300"
                      >
                        {t(language, 'home.discover')}
                      </button>
                    </div>

                    <div className="mt-8 grid grid-cols-3 gap-6 sm:gap-8">
                      <div>
                        <p className="text-2xl sm:text-3xl font-light text-accent">{categoryProducts.length}+</p>
                        <p className="text-xs sm:text-sm text-muted-foreground font-light tracking-widest uppercase">{t(language, 'home.products')}</p>
                      </div>
                      <div>
                        <p className="text-2xl sm:text-3xl font-light text-accent">4.8/5</p>
                        <p className="text-xs sm:text-sm text-muted-foreground font-light tracking-widest uppercase">{t(language, 'home.rating')}</p>
                      </div>
                      <div>
                        <p className="text-2xl sm:text-3xl font-light text-accent">100%</p>
                        <p className="text-xs sm:text-sm text-muted-foreground font-light tracking-widest uppercase">{t(language, 'home.premium')}</p>
                      </div>
                    </div>
                  </div>

                  {/* Image Grid - Design premium */}
                  <div className="flex-1">
                    <div className="grid grid-cols-2 gap-4 sm:gap-6">
                      {categoryProducts.slice(0, 4).map((product, idx) => (
                        <div
                          key={product.id}
                          className="relative group aspect-square bg-secondary/10 rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-500 cursor-pointer border border-border/50 hover:border-accent"
                          onClick={() => router.push(`/product/${product.id}`)}
                        >
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-700"
                            sizes="(max-width: 768px) 50vw, 25vw"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                            <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                              <p className="text-sm font-light text-white mb-1 truncate">{product.name}</p>
                              <div className="flex items-baseline gap-2">
                                <p className="text-lg text-accent font-light">€{product.price.toFixed(2)}</p>
                                {product.originalPrice && (
                                  <p className="text-xs text-white/70 line-through">€{product.originalPrice.toFixed(2)}</p>
                                )}
                              </div>
                            </div>
                          </div>
                          {product.discount && (
                            <div className="absolute top-3 right-3 bg-accent text-accent-foreground px-2 py-1 text-xs font-bold rounded-full shadow-lg">
                              -{product.discount}%
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </section>

        {/* Call to Action - Section finale élégante */}
        <section className="relative py-32 bg-foreground text-background overflow-hidden">
          {/* Image de fond élégante */}
          <div className="absolute inset-0 opacity-10">
            <Image 
              src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070&auto=format&fit=crop"
              alt="Luxury Fashion" 
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-foreground via-foreground/95 to-foreground"></div>
          </div>
          
          {/* Motif décoratif */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <span className="text-xs font-light tracking-widest text-background/70 uppercase mb-4 block">
              {t(language, 'home.readyToTransform')}
            </span>
            <h3 className="font-serif text-5xl sm:text-6xl md:text-7xl font-light mb-8 text-balance leading-tight">
              {t(language, 'home.readyToTransform')}
            </h3>
            <div className="w-24 h-px bg-background/30 mx-auto mb-8"></div>
            <p className="text-xl sm:text-2xl font-light mb-12 text-background/90 max-w-2xl mx-auto leading-relaxed">
              {t(language, 'home.joinCustomers')}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => setShowProductView(true)}
                className="px-12 py-4 bg-background text-foreground hover:bg-accent hover:text-background font-light tracking-widest transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl rounded-lg"
              >
                {t(language, 'home.getStarted')}
              </button>
              <button
                onClick={() => {
                  const newsletter = document.getElementById('newsletter')
                  newsletter?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="px-12 py-4 border-2 border-background/30 text-background hover:border-background hover:bg-background/10 font-light tracking-widest transition-all duration-300 rounded-lg"
              >
                Newsletter
              </button>
            </div>
          </div>
        </section>

        <Newsletter />
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Header cartCount={items.length} onCartClick={() => setShowCart(true)} />

      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button and Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-12">
            <div>
              <button
                onClick={() => {
                  setShowProductView(false)
                  setSelectedCategory(null)
                  setSearchQuery('')
                }}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors mb-4 font-light tracking-widest flex items-center gap-2 group"
              >
                <span className="group-hover:-translate-x-1 transition-transform">←</span> {t(language, 'home.backToHome')}
              </button>
              <h2 className="font-serif text-4xl sm:text-5xl font-light text-foreground">
                {selectedCategory ? `${t(language, 'home.collection')} ${selectedCategory}` : t(language, 'home.allProducts')}
              </h2>
            </div>
          </div>

          {/* Search Bar */}
          <div className="mb-8 flex justify-center">
            <div className="w-full max-w-2xl relative">
              <input
                type="text"
                placeholder={t(language, 'home.searchPlaceholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-6 py-4 border border-border rounded-lg bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent font-light transition-all"
              />
            </div>
          </div>

          {/* Sort Filter */}
          <SortFilter 
            onSortChange={setSortOption} 
            currentSort={sortOption}
            productCount={filteredProducts.length}
          />

          {/* Category Filters */}
          <div className="mb-12 flex gap-2 justify-center flex-wrap">
                      <button
              onClick={() => { setSelectedCategory(null); router.push('/') }}
              className={`px-6 py-2 text-sm tracking-widest font-light transition-all ${
                !selectedCategory
                  ? 'text-foreground border-b-2 border-accent'
                  : 'text-muted-foreground hover:text-foreground border-b-2 border-transparent'
              }`}
            >
                Tous
            </button>
            {categories.map(category => (
              <button
                key={category}
                onClick={() => { setSelectedCategory(category); router.push(`/?category=${encodeURIComponent(category)}`) }}
                className={`px-6 py-2 text-sm tracking-widest font-light transition-all ${
                  selectedCategory === category
                    ? 'text-foreground border-b-2 border-accent'
                    : 'text-muted-foreground hover:text-foreground border-b-2 border-transparent'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
              {filteredProducts.map((product, index) => (
                <div
                  key={product.id}
                  className="animate-in fade-in slide-in-from-bottom-4"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <ProductCard
                    product={product}
                    onAddToCart={() => handleAddToCart(product)}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-24">
              <p className="text-muted-foreground text-lg mb-6">{t(language, 'home.noProducts')}</p>
              <button
                onClick={() => { setSearchQuery(''); setSelectedCategory(null); }}
                className="px-8 py-3 border border-foreground text-foreground hover:bg-foreground hover:text-background transition-all font-light tracking-widest hover:scale-105"
              >
                {t(language, 'home.reset')}
              </button>
            </div>
          )}
        </div>
      </section>

      <Features />
      <Newsletter />
      <Footer />
    </div>
  )
}
