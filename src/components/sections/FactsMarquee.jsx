import Marquee from '../ui/Marquee'

const FACTS = [
  'Tea is the 2nd most consumed drink on Earth',
  'Coffee has 800+ flavor compounds',
  'Kefir contains 30+ probiotic strains',
  'A tea plant can live 1,000+ years',
  'Guaraná has 2× the caffeine of coffee beans',
  'Cold-pressed juice retains 5× more nutrients',
  'Finland consumes the most coffee per capita',
  'Pomegranate juice has more antioxidants than red wine',
]

const QUOTES = [
  '"Coffee is a language in itself." — Jackie Chan',
  '"Tea is the elixir of life." — Lao Tzu',
  '"Water is the driving force of all nature." — Leonardo da Vinci',
  '"In wine there is wisdom, in beer there is freedom, in water there is bacteria." — Benjamin Franklin',
  '"A cup of tea would restore my normality." — Douglas Adams',
]

export default function FactsMarquee() {
  return (
    <section style={{
      padding: '64px 0',
      background: 'var(--bg-secondary)',
      borderTop: '1px solid var(--border-subtle)',
      borderBottom: '1px solid var(--border-subtle)',
      overflow: 'hidden',
    }}>
      <div style={{ marginBottom: 24 }}>
        <Marquee items={FACTS} direction="left" speed={25} />
      </div>
      <Marquee items={QUOTES} direction="right" speed={35} italic />
    </section>
  )
}
