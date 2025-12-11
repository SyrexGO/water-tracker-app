import { useState, useEffect, useCallback, useMemo } from 'react'
import './animations.css'
import './App.css'
import WaterStats from './components/WaterStats'
import AddWaterButtons from './components/AddWaterButtons'
import WaterHistory from './components/WaterHistory'
import DateNavigator from './components/DateNavigator'
import OverallStats from './components/OverallStats'
import WeeklyChart from './components/WeeklyChart'
import TimeDistributionChart from './components/TimeDistributionChart'
import TrendChart from './components/TrendChart'
import SettingsModal from './components/SettingsModal'
const getInitialWaterValue = () => {
  const saved = localStorage.getItem('waterTracker')
  if (saved !== null) {
    const pasrsed = JSON.parse(saved)
    if (Array.isArray(pasrsed)) {
      return {}
    }
    return pasrsed
  }
  return {}
}
const getInitialDailyGoal = () => {
  const saved = localStorage.getItem('dailyGoal')
  if (saved !== null) {
    return JSON.parse(saved)
  }
  return 2000
}
function App() {
  const [currentDate, setCurrentDate] = useState(
    new Date().toISOString().split('T')[0]
  )
  const [waterEntries, setWaterEntries] = useState(getInitialWaterValue())
  const [dailyGoal, setDailyGoal] = useState(getInitialDailyGoal())
  const [sortOrder, setSortOrder] = useState('newest')
  const [editingId, setEditingId] = useState(null)
  const [editAmount, setEditAmount] = useState('')
  const [minFilter, setMinFilter] = useState('')
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const todayEntries = waterEntries[currentDate] || []
  const totalWater = useMemo(() => {
    return todayEntries.reduce((acc, entry) => acc + entry.amount, 0)
  }, [todayEntries])
  const entriesCount = todayEntries.length
  const [lastUpdated, setLastUpdated] = useState(
    new Date().toLocaleTimeString()
  )
  const [showSaved, setShowSaved] = useState(false)
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  const averageAmount =
    entriesCount > 0 ? Math.round(totalWater / entriesCount) : 0
  const maxAmount =
    entriesCount > 0 ? Math.max(...todayEntries.map((e) => e.amount)) : 0
  const [streak, setStreak] = useState(() => {
    const savedStreak = localStorage.getItem('waterStreak')
    return savedStreak ? parseInt(savedStreak) : 0
  })
  const [lastCompletedDate, setLastCompletedDate] = useState(() => {
    return localStorage.getItem('lastCompletedDate')
  })

  // --- Touch Gestures ---
  const [touchStart, setTouchStart] = useState(null)
  const [touchEnd, setTouchEnd] = useState(null)

  const onTouchStart = (e) => {
    setTouchEnd(null)
    setTouchStart(e.targetTouches[0].clientX)
  }

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return
    const distance = touchStart - touchEnd
    const minSwipeDistance = 50

    if (Math.abs(distance) < minSwipeDistance) return

    const d = new Date(currentDate)
    if (distance > 0) {
      // Swipe Left -> Next Day (future)
      d.setDate(d.getDate() + 1)
    } else {
      // Swipe Right -> Prev Day (past)
      d.setDate(d.getDate() - 1)
    }
    handleDateChange(d.toISOString().split('T')[0])
  }
  // ----------------------

  const startEditing = useCallback((entry) => {
    setEditingId(entry.id)
    setEditAmount(entry.amount)
  })
  const saveEdit = useCallback((id) => {
    setWaterEntries((prevEntries) => {
      const currentDayEntries = prevEntries[currentDate] || []
      const updatedDayEntries = currentDayEntries.map((entry) => {
        if (entry.id === id) {
          return { ...entry, amount: Number(editAmount) }
        }
        return entry
      })
      return {
        ...prevEntries,
        [currentDate]: updatedDayEntries,
      }
    })
    setEditingId(null)
    setEditAmount('')
  })
  const handleAddWater = (amount) => {
    const newEntry = {
      id: Date.now(),
      amount: amount,
      time: new Date(),
    }
    setWaterEntries((prevEntries) => {
      const currentDayEntries = prevEntries[currentDate] || []
      return {
        ...prevEntries,
        [currentDate]: [...currentDayEntries, newEntry],
      }
    })
    setLastUpdated(new Date().toLocaleTimeString())
  }
  const toggleSort = () => {
    const newOrder = sortOrder === 'newest' ? 'oldest' : 'newest'
    setSortOrder(newOrder)
    setWaterEntries((prevEntries) => {
      const currentDayEntries = prevEntries[currentDate] || []
      const sorted = [...currentDayEntries]
      sorted.sort((a, b) => {
        const timeA = new Date(a.time).getTime()
        const timeB = new Date(b.time).getTime()
        return newOrder === 'newest' ? timeB - timeA : timeA - timeB
      })
      return {
        ...prevEntries,
        [currentDate]: sorted,
      }
    })
  }
  const handleReset = () => {
    setWaterEntries((prevEntries) => {
      return {
        ...prevEntries,
        [currentDate]: [],
      }
    })
    setLastUpdated(new Date().toLocaleTimeString())
  }
  const handleDateChange = (newDate) => {
    setCurrentDate(newDate)
  }
  const deleteData = () => {
    localStorage.removeItem('waterTracker')
    localStorage.removeItem('dailyGoal')
    setDailyGoal(2000)
    setWaterEntries({})
    setLastUpdated(new Date().toLocaleTimeString())
  }
  const percentageComplete = useMemo(() => {
    return Math.min((totalWater / dailyGoal) * 100, 100)
  }, [totalWater, dailyGoal])
  const resetData = useCallback((id) => {
    setWaterEntries((prevEntries) => {
      const currentDayEntries = prevEntries[currentDate] || []
      const updatedDayEntries = currentDayEntries.filter(
        (entry) => entry.id !== id
      )
      return {
        ...prevEntries,
        [currentDate]: updatedDayEntries,
      }
    })
  })
  useEffect(() => {
    localStorage.setItem('waterTracker', JSON.stringify(waterEntries))
    setShowSaved(true)
  }, [waterEntries])
  useEffect(() => {
    localStorage.setItem('dailyGoal', JSON.stringify(dailyGoal))
    setShowSaved(true)
  }, [dailyGoal])
  useEffect(() => {
    // Проверяем, достигнута ли цель
    if (totalWater >= dailyGoal) {
      const today = new Date().toDateString()

      // Если сегодня мы еще не обновляли стрик (защита от повторного обновления за сегодня)
      if (lastCompletedDate !== today) {
        // Вычисляем вчерашнюю дату
        const yesterdayDate = new Date()
        yesterdayDate.setDate(yesterdayDate.getDate() - 1)
        const yesterday = yesterdayDate.toDateString()

        // Если последний раз цель была достигнута вчера -> увеличиваем стрик
        if (lastCompletedDate === yesterday) {
          setStreak((prev) => prev + 1)
        } else {
          // Если вчера пропустили (или это первый раз) -> начинаем заново с 1
          setStreak(1)
        }

        // Запоминаем, что сегодня мы молодцы
        setLastCompletedDate(today)
      }
    }
  }, [totalWater, dailyGoal, lastCompletedDate])

  useEffect(() => {
    localStorage.setItem('waterStreak', streak)
    if (lastCompletedDate) {
      localStorage.setItem('lastCompletedDate', lastCompletedDate)
    }
  }, [streak, lastCompletedDate])

  useEffect(() => {
    if (showSaved) {
      const timer = setTimeout(() => {
        setShowSaved(false)
      }, 2000)
      return () => clearTimeout(timer)
    }
  }, [showSaved])
  return (
    <div
      className="App"
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      <div
        className="header-row"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <h1>Water Tracker</h1>
        <button
          onClick={toggleTheme}
          style={{
            background: 'none',
            border: 'none',
            fontSize: '1.5rem',
            cursor: 'pointer',
          }}
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
        <button
          onClick={() => setIsSettingsOpen(true)}
          style={{
            background: 'none',
            border: 'none',
            fontSize: '1.5rem',
            cursor: 'pointer',
            marginLeft: '1rem',
          }}
          aria-label="Настройки"
        >
          ⚙️
        </button>
      </div>
      {isSettingsOpen && (
        <SettingsModal
          currentGoal={dailyGoal}
          onSave={(newGoal) => {
            setDailyGoal(newGoal)
          }}
          onClose={() => setIsSettingsOpen(false)}
        />
      )}
      {showSaved && <div className="save-notification">Сохранено ✓</div>}
      <p>Отслеживай сколько воды ты выпил сегодня!</p>
      <DateNavigator
        currentDate={currentDate}
        onDateChange={handleDateChange}
      />
      <OverallStats waterEntries={waterEntries} />
      <WaterStats
        totalWater={totalWater}
        dailyGoal={dailyGoal}
        setDailyGoal={setDailyGoal}
        percentageComplete={percentageComplete}
        streak={streak}
        lastUpdated={lastUpdated}
      />
      <AddWaterButtons
        handleAddWater={handleAddWater}
        handleReset={handleReset}
        deleteData={deleteData}
      />
      {Object.keys(waterEntries).length === 0 && (
        <div className="empty-charts">
          <p>Начните добавлять записи, чтобы увидеть статистику</p>
        </div>
      )}
      {Object.keys(waterEntries).length > 0 && (
        <div className=" charts-section">
          <h2>Статистика</h2>
          <div className="charts-grid">
            <WeeklyChart waterEntries={waterEntries} dailyGoal={dailyGoal} />
            <TimeDistributionChart entries={todayEntries} />
            <TrendChart waterEntries={waterEntries} />
          </div>
        </div>
      )}

      <WaterHistory
        waterEntries={todayEntries}
        entriesCount={entriesCount}
        averageAmount={averageAmount}
        maxAmount={maxAmount}
        toggleSort={toggleSort}
        sortOrder={sortOrder}
        minFilter={minFilter}
        setMinFilter={setMinFilter}
        editingId={editingId}
        startEditing={startEditing}
        editAmount={editAmount}
        setEditAmount={setEditAmount}
        resetData={resetData}
        saveEdit={saveEdit}
      />
    </div>
  )
}

export default App
