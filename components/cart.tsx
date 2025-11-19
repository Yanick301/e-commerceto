"use client"

import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useLanguage } from '@/lib/language-context'
import { t } from '@/lib/i18n'

interface CartItem {
  id: number
  name: string
  price: number
  quantity: number
  image: string
}

interface CartProps {
  items: CartItem[]
  onRemove: (productId: number) => void
  onUpdateQuantity: (productId: number, quantity: number) => void
}

export default function Cart({ items, onRemove, onUpdateQuantity }: CartProps) {
  const { language } = useLanguage()
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const shipping = subtotal > 100 ? 0 : 10
  const tax = subtotal * 0.20
  const total = subtotal + shipping + tax

  if (items.length === 0) {
    return (
      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col items-center justify-center py-12">
          <ShoppingBag className="w-16 h-16 text-muted-foreground mb-4" />
          <h2 className="text-2xl font-bold text-foreground mb-2">{t(language, 'cart.empty')}</h2>
          <p className="text-muted-foreground mb-6">{t(language, 'cart.continueShopping')}</p>
          <Link href="/" className="bg-primary text-primary-foreground px-6 py-3 rounded-md font-medium hover:bg-primary/90 transition-colors">
            {t(language, 'cart.continueShopping')}
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold text-foreground mb-8">{t(language, 'cart.title')}</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="space-y-4">
            {items.map(item => (
              <div key={item.id} className="flex gap-4 border border-border rounded-lg p-4 bg-card">
                <img
                  src={item.image || "/placeholder.svg"}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded-md"
                />

                <div className="flex-1">
                  <h3 className="font-semibold text-lg text-foreground mb-1">{item.name}</h3>
                  <p className="text-2xl font-bold text-foreground mb-3">€{item.price.toFixed(2)}</p>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      className="p-1 border border-border rounded-md hover:bg-muted transition-colors"
                      aria-label="Diminuer la quantité"
                    >
                      <Minus size={18} />
                    </button>
                    <span className="px-4 py-1 font-medium text-foreground min-w-12 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      className="p-1 border border-border rounded-md hover:bg-muted transition-colors"
                      aria-label="Augmenter la quantité"
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                </div>

                <button
                  onClick={() => onRemove(item.id)}
                  className="text-destructive hover:text-destructive/80 transition-colors p-2"
                    aria-label={`${t(language, 'cart.remove')}: ${item.name}`}
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-6 h-fit sticky top-4">
          <h2 className="text-xl font-bold text-foreground mb-4">{t(language, 'cart.title')}</h2>

          <div className="space-y-3 mb-6 pb-6 border-b border-border">
            <div className="flex justify-between text-foreground">
              <span>{t(language, 'cart.subtotal')}</span>
              <span className="font-medium">€{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-foreground">
              <span>{t(language, 'cart.shipping')}</span>
              <span className={`font-medium ${shipping === 0 ? 'text-green-600' : ''}`}>
                {shipping === 0 ? 'Gratuit' : `€${shipping.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between text-foreground">
              <span>Taxe (20%)</span>
              <span className="font-medium">€{tax.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex justify-between mb-6">
            <span className="text-lg font-bold text-foreground">{t(language, 'cart.total')}</span>
            <span className="text-2xl font-bold text-accent">€{total.toFixed(2)}</span>
          </div>

          <Link href="/checkout" className="w-full bg-primary text-primary-foreground py-3 rounded-md font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 mb-3">
            {t(language, 'cart.checkout')}
            <ArrowRight size={20} />
          </Link>

          <Link href="/" className="w-full bg-muted text-foreground py-3 rounded-md font-semibold hover:bg-muted/80 transition-colors text-center">
            {t(language, 'cart.continueShopping')}
          </Link>

          {shipping === 0 && (
            <p className="text-center text-green-600 text-sm font-medium mt-4">
              ✓ {t(language, 'product.freeShipping')}
            </p>
          )}
        </div>
      </div>
    </main>
  )
}
