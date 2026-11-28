import { useState } from 'react'
import { Button } from './components/Button/Button'

// as const сохраняет точные строки, а не просто string:
// тогда их можно передать в variant и size без ошибки типов
const variants = ['primary', 'secondary', 'danger', 'ghost'] as const
const sizes = ['sm', 'md', 'lg'] as const

export default function App() {
  const [saving, setSaving] = useState(false)

  function handleSave() {
    setSaving(true)
    // setTimeout выполнит функцию через 2000 мс: «сохранение» закончится
    setTimeout(() => setSaving(false), 2000)
  }

  return (
    <main style={{ display: 'grid', gap: 24, maxWidth: 640 }}>
      <h1>Кнопки</h1>

      {/* map превращает массив в разметку: по строке на вариант, по кнопке на размер */}
      {variants.map((variant) => (
        <div key={variant} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          {sizes.map((size) => (
            <Button key={size} variant={variant} size={size}>
              {variant} {size}
            </Button>
          ))}
        </div>
      ))}

      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <Button disabled>Неактивная</Button>
        <Button variant="secondary" icon={<span aria-hidden="true">+</span>}>
          Добавить
        </Button>
        <Button loading={saving} onClick={handleSave}>
          Сохранить
        </Button>
      </div>

      <Button variant="secondary" fullWidth>
        На всю ширину
      </Button>
    </main>
  )
}