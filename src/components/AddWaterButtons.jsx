export default function AddWaterButtons({
  handleAddWater,
  deleteData,
  handleReset,
}) {
  return (
    <div className="button-group">
      <button
        onClick={() => handleAddWater(100)}
        className="add-button small"
        aria-label="Добавить 100 миллилитров воды"
      >
        Добавить (100мл)
      </button>
      <button
        className="add-button"
        onClick={() => handleAddWater(250)}
        aria-label="Добавить 250 миллилитров воды"
      >
        Добавить 1 стакан (250 мл)
      </button>
      <button
        className="add-button large"
        onClick={() => handleAddWater(500)}
        aria-label="Добавить 500 миллилитров воды"
      >
        Добавить 2 стакана (500 мл)
      </button>
      <button
        className="reset-button"
        onClick={handleReset}
        aria-label="Сброс значений"
      >
        Сбросить
      </button>
      <button
        className="reset-button"
        onClick={deleteData}
        aria-label="Очистить данные"
      >
        Очистить данные
      </button>
    </div>
  )
}
