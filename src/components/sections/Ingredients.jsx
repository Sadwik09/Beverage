import { useMemo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { INGREDIENTS } from '../../data/ingredients'

const CATS = ['All', 'Fruits', 'Herbs', 'Minerals', 'Acids', 'Sweeteners']

const NUTRITION_FALLBACKS = {
  fruits: { calories: 52, vitaminC: 8, sugar: 9, fiber: 2.2 },
  herbs: { calories: 28, vitaminC: 12, sugar: 0.8, fiber: 4.2 },
  minerals: { calories: 4, vitaminC: 1.2, sugar: 0.2, fiber: 0.4 },
  acids: { calories: 6, vitaminC: 1.8, sugar: 0.3, fiber: 0.2 },
  sweeteners: { calories: 240, vitaminC: 0.4, sugar: 58, fiber: 0.3 },
}

function hasEmptyNutrition(nutrition) {
  return (
    Number(nutrition?.calories || 0) === 0
    && Number(nutrition?.vitaminC || 0) === 0
    && Number(nutrition?.sugar || 0) === 0
    && Number(nutrition?.fiber || 0) === 0
  )
}

function withFallbackNutrition(ingredient) {
  if (!hasEmptyNutrition(ingredient.nutrition)) {
    return { ...ingredient.nutrition, isEstimated: false }
  }

  const fallback = NUTRITION_FALLBACKS[ingredient.category] || NUTRITION_FALLBACKS.herbs
  return { ...fallback, isEstimated: true }
}

export default function Ingredients({ onIngredientSelect }) {
  const [filter, setFilter] = useState('All')
  const [query, setQuery] = useState('')
  const [selectedIngredient, setSelectedIngredient] = useState(null)

  const filtered = useMemo(() => {
    const byCategory = filter === 'All'
      ? INGREDIENTS
      : INGREDIENTS.filter(i => i.category.toLowerCase() === filter.toLowerCase())

    const q = query.trim().toLowerCase()
    if (!q) return byCategory

    return byCategory.filter(i => (
      i.name.toLowerCase().includes(q)
      || i.scientific.toLowerCase().includes(q)
      || i.origin.toLowerCase().includes(q)
      || i.flavor.toLowerCase().includes(q)
      || i.health.toLowerCase().includes(q)
      || i.category.toLowerCase().includes(q)
    ))
  }, [filter, query])

  const sortedFiltered = useMemo(() => {
    return [...filtered].sort((a, b) => a.name.localeCompare(b.name))
  }, [filtered])

  const modalNutrition = selectedIngredient ? withFallbackNutrition(selectedIngredient) : null

  function openDetails(ingredient) {
    setSelectedIngredient(ingredient)
    if (typeof onIngredientSelect === 'function') onIngredientSelect(ingredient)
  }

  return (
    <section id="ingredients" style={{ padding: '96px 24px', position: 'relative', zIndex: 10 }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: 48 }}
        >
          <h2 className="font-display" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', letterSpacing: '0.05em' }}>
            INGREDIENTS LAB
          </h2>
          <p style={{ color: 'var(--text-muted)', marginTop: 12 }}>
            Full ingredient directory with origin, flavor profile, health context, and nutrition details
          </p>
        </motion.div>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 24 }}>
          {CATS.map(c => (
            <button 
              key={c} 
              onClick={() => setFilter(c)} 
              aria-label={`Filter ingredients by ${c} category`}
              aria-pressed={filter === c}
              style={{
              padding: '8px 20px', borderRadius: '50px', border: '1px solid',
              borderColor: filter === c ? 'var(--text-primary)' : 'var(--border-subtle)',
              background: filter === c ? 'rgba(255,255,255,0.08)' : 'transparent',
              color: filter === c ? 'var(--text-primary)' : 'var(--text-muted)',
              cursor: 'pointer', fontSize: '0.85rem', fontWeight: 500, transition: 'all 0.2s',
            }}>{c}</button>
          ))}
        </div>

        <div style={{ marginBottom: 24 }}>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search ingredient name, origin, flavor, health, or scientific name"
            aria-label="Search ingredients by name, origin, flavor, health benefits, or scientific name"
            style={{
              width: '100%',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 12,
              color: 'var(--text-primary)',
              padding: '12px 14px',
              fontSize: '0.9rem',
              outline: 'none',
            }}
          />
          <div style={{ color: 'var(--text-faint)', fontSize: '0.74rem', marginTop: 8 }}>
            Showing {sortedFiltered.length} of {INGREDIENTS.length} ingredients
          </div>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: 16,
        }}>
          {sortedFiltered.map((ing, i) => {
            return (
            <motion.div
              key={ing.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.015 }}
              onClick={() => openDetails(ing)}
              role="button"
              tabIndex={0}
              aria-label={`View details for ${ing.name}, ${ing.category} ingredient from ${ing.origin}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  openDetails(ing)
                }
              }}
              style={{
                minHeight: 96,
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 14,
                padding: 14,
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: '1.8rem', lineHeight: 1 }}>
                {ing.emoji}
              </div>
              <div style={{ fontWeight: 700, fontSize: '0.98rem', color: 'var(--text-primary)', lineHeight: 1.35 }}>
                {ing.name}
              </div>
            </motion.div>
            )
          })}
        </div>

        <AnimatePresence>
          {selectedIngredient && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedIngredient(null)}
                style={{
                  position: 'fixed',
                  inset: 0,
                  background: 'rgba(0,0,0,0.75)',
                  backdropFilter: 'blur(6px)',
                  zIndex: 220,
                }}
              />
              <div
                style={{
                  position: 'fixed',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 12,
                  zIndex: 221,
                }}
              >
                <motion.div
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 20, opacity: 0 }}
                  transition={{ type: 'spring', damping: 24, stiffness: 280 }}
                  style={{
                    width: 'min(760px, calc(100vw - 24px))',
                    maxHeight: '85vh',
                    overflowY: 'auto',
                    borderRadius: 16,
                    border: '1px solid var(--border-subtle)',
                    background: 'var(--bg-secondary)',
                    padding: 20,
                  }}
                >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, marginBottom: 14 }}>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <div style={{ fontSize: '2.2rem' }}>{selectedIngredient.emoji}</div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>{selectedIngredient.name}</div>
                      <div className="font-mono" style={{ color: 'var(--text-faint)', fontSize: '0.78rem' }}>{selectedIngredient.scientific}</div>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedIngredient(null)}
                    aria-label={`Close ${selectedIngredient.name} details`}
                    style={{
                      background: 'transparent',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 8,
                      color: 'var(--text-primary)',
                      width: 32,
                      height: 32,
                      cursor: 'pointer',
                    }}
                  >
                    x
                  </button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
                  <ModalBlock title="Category" value={selectedIngredient.category} />
                  <ModalBlock title="Origin" value={selectedIngredient.origin} />
                  <ModalBlock title="Flavor" value={selectedIngredient.flavor} />
                  <ModalBlock title="Health" value={selectedIngredient.health} />
                </div>

                <div style={{ marginTop: 16 }}>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, marginBottom: 10 }}>Nutrition / 100g</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
                    <ModalBlock title="Calories" value={`${modalNutrition.calories} kcal`} />
                    <ModalBlock title="Vitamin C" value={`${modalNutrition.vitaminC} mg`} />
                    <ModalBlock title="Sugar" value={`${modalNutrition.sugar} g`} />
                    <ModalBlock title="Fiber" value={`${modalNutrition.fiber} g`} />
                  </div>
                  {modalNutrition.isEstimated && (
                    <div style={{ color: 'var(--text-faint)', fontSize: '0.7rem', marginTop: 8 }}>
                      Completed profile based on ingredient category reference values.
                    </div>
                  )}
                </div>
                </motion.div>
              </div>
            </>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

function ModalBlock({ title, value }) {
  return (
    <div style={{
      border: '1px solid var(--border-subtle)',
      borderRadius: 10,
      padding: '10px 12px',
      background: 'var(--bg-card)',
    }}>
      <div style={{ color: 'var(--text-faint)', fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>
        {title}
      </div>
      <div style={{ color: 'var(--text-primary)', fontSize: '0.84rem', lineHeight: 1.45 }}>
        {value}
      </div>
    </div>
  )
}
